// Server route for lead submissions: rate-limits, validates with Zod, uploads private photos, saves to Supabase, and sends alerts.

import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { dispatchLeadAlerts } from "@/lib/alerts";
import { checkRateLimit } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_LEAD_PHOTOS,
  MAX_PHOTO_BYTES,
  leadSubmissionSchema,
} from "@/lib/validation";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

function getExtensionFromMime(mime: string): string {
  if (mime === "image/png") return "png";
  if (mime === "image/webp") return "webp";
  if (mime === "image/heic" || mime === "image/heif") return "heic";
  return "jpg";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const contentType = request.headers.get("content-type") ?? "";
    let rawFields: Record<string, unknown> = {};
    const photoFiles: File[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      rawFields = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        email: formData.get("email") ?? "",
        property_type: formData.get("property_type") ?? "",
        area: formData.get("area") ?? "",
        need: formData.get("need"),
        timing: formData.get("timing") ?? "",
        message: formData.get("message") ?? "",
        source: formData.get("source") ?? "",
        utm_source: formData.get("utm_source") ?? "",
        utm_campaign: formData.get("utm_campaign") ?? "",
        utm_content: formData.get("utm_content") ?? "",
        consent: formData.get("consent") === "true",
        website: formData.get("website") ?? "",
        formStartedAt: formData.get("formStartedAt"),
      };

      const files = formData.getAll("photos");
      for (const item of files) {
        if (item instanceof File && item.size > 0) {
          photoFiles.push(item);
        }
      }
    } else {
      rawFields = (await request.json()) as Record<string, unknown>;
    }

    const parsed = leadSubmissionSchema.safeParse(rawFields);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message ?? "Invalid form input." },
        { status: 400 }
      );
    }

    if (photoFiles.length > MAX_LEAD_PHOTOS) {
      return NextResponse.json(
        { error: `You can upload up to ${MAX_LEAD_PHOTOS} photos.` },
        { status: 400 }
      );
    }

    for (const file of photoFiles) {
      if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: "Only JPG, PNG, WEBP, or HEIC images are allowed." },
          { status: 400 }
        );
      }
      if (file.size > MAX_PHOTO_BYTES) {
        return NextResponse.json(
          { error: "Each photo must be 5 MB or smaller." },
          { status: 400 }
        );
      }
    }

    const supabase = createSupabaseAdminClient();
    const uploadedPaths: string[] = [];

    for (const file of photoFiles) {
      const ext = getExtensionFromMime(file.type);
      const objectPath = `${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      const { error: uploadError } = await supabase.storage
        .from("lead-photos")
        .upload(objectPath, buffer, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        console.error("[leads] Photo upload failed:", uploadError.message);
        return NextResponse.json(
          { error: "Failed to upload attached photo. Please try again." },
          { status: 500 }
        );
      }

      uploadedPaths.push(objectPath);
    }

    const data = parsed.data;
    const { error: insertError } = await supabase.from("leads").insert({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      property_type: data.property_type || null,
      area: data.area || null,
      need: data.need,
      timing: data.timing || null,
      message: data.message || null,
      photo_urls: uploadedPaths,
      source: data.source || "/",
      utm_source: data.utm_source || null,
      utm_campaign: data.utm_campaign || null,
      utm_content: data.utm_content || null,
      status: "new",
      consent_given: true,
    });

    if (insertError) {
      console.error("[leads] Database insert failed:", insertError.message);
      return NextResponse.json(
        { error: "Could not save your request. Please try again." },
        { status: 500 }
      );
    }

    // Alerts are non-blocking for lead persistence: errors are logged internally.
    await dispatchLeadAlerts({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      need: data.need,
      area: data.area || null,
      source: data.source || "/",
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[leads] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
