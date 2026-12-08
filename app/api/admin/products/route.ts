// Admin API route to create products with optional photo upload (server-verified admin only).

import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminUser } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { ALLOWED_IMAGE_MIME_TYPES, MAX_PHOTO_BYTES } from "@/lib/validation";

const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  category: z.enum(["curtains", "sofas"]),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and dashes."),
  edition: z.string().trim().min(2).max(60),
  starting_price_label: z.string().trim().min(2).max(80),
  description: z.string().trim().max(1000).default(""),
});

export async function POST(request: Request) {
  const admin = await requireAdminUser();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    slug: formData.get("slug"),
    edition: formData.get("edition") || "Custom & Ready-Made",
    starting_price_label:
      formData.get("starting_price_label") || "Starting from AED [EDIT ME]",
    description: formData.get("description") || "",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid product data." },
      { status: 400 }
    );
  }

  const supabase = createSupabaseAdminClient();
  const images: { src: string; alt: string; label: string }[] = [];

  const file = formData.get("photo");
  if (file instanceof File && file.size > 0) {
    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type) || file.size > MAX_PHOTO_BYTES) {
      return NextResponse.json(
        { error: "Product photo must be JPG/PNG/WEBP under 5 MB." },
        { status: 400 }
      );
    }

    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const path = `${parsed.data.category}/${randomUUID()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from("product-photos")
      .upload(path, buffer, { contentType: file.type, upsert: false });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const { data: pub } = supabase.storage
      .from("product-photos")
      .getPublicUrl(path);

    images.push({
      src: pub.publicUrl,
      alt: `${parsed.data.name} — Casa Luxe Dubai`,
      label: parsed.data.name,
    });
  }

  const { data: created, error } = await supabase
    .from("products")
    .insert({
      ...parsed.data,
      images,
      is_active: true,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ product: created }, { status: 201 });
}
