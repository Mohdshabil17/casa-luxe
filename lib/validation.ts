// Server-side Zod validation schemas for leads, UAE phone numbers, and image uploads.
import { z } from "zod";

export const MAX_LEAD_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB
export const MIN_FORM_FILL_MS = 1500;

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

export function normalizeUaePhone(raw: string): string {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  if (cleaned.startsWith("00971")) {
    return `+971${cleaned.slice(5)}`;
  }
  if (cleaned.startsWith("971")) {
    return `+${cleaned}`;
  }
  return cleaned;
}

const uaePhoneSchema = z
  .string()
  .trim()
  .max(24, "Phone number is too long.")
  .transform(normalizeUaePhone)
  .refine(
    (val) => /^\+971(?:5[024568]|[234679])\d{7}$/.test(val),
    "Enter a valid UAE number with country code (e.g., +971 50 123 4567)."
  );

export const leadSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  phone: uaePhoneSchema,
  email: z
    .string()
    .trim()
    .max(120, "Email must be 120 characters or fewer.")
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  property_type: z
    .string()
    .trim()
    .max(40, "Property type is too long.")
    .optional()
    .or(z.literal("")),
  area: z
    .string()
    .trim()
    .max(100, "Area must be 100 characters or fewer.")
    .optional()
    .or(z.literal("")),
  need: z
    .string()
    .trim()
    .min(2, "Please select what you need.")
    .max(60, "Need must be 60 characters or fewer."),
  timing: z
    .string()
    .trim()
    .max(60, "Timing must be 60 characters or fewer.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be 1000 characters or fewer.")
    .optional()
    .or(z.literal("")),
  source: z
    .string()
    .trim()
    .max(150)
    .optional()
    .or(z.literal("")),
  utm_source: z.string().trim().max(100).optional().or(z.literal("")),
  utm_campaign: z.string().trim().max(100).optional().or(z.literal("")),
  utm_content: z.string().trim().max(100).optional().or(z.literal("")),
  consent: z.literal(true, {
    error: "Privacy consent is required before submitting.",
  }),
  website: z
    .string()
    .max(0, "Spam check failed.")
    .optional()
    .default(""),
  formStartedAt: z.coerce
    .number()
    .refine(
      (ts) => Number.isFinite(ts) && Date.now() - ts >= MIN_FORM_FILL_MS,
      "Please take a moment before submitting the form."
    ),
});

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "quote-sent",
  "won",
  "lost",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];
