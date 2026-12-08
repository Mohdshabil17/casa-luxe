// Builds WhatsApp consultation links using the public environment variable.

const DEFAULT_MESSAGE =
  "Hello Casa Luxe, I would like to arrange a complimentary home measurement in Dubai.";

export function getWhatsAppUrl(customMessage?: string): string {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const sanitizedNumber = rawNumber.replace(/[^\d]/g, "");
  const text = encodeURIComponent(customMessage ?? DEFAULT_MESSAGE);

  if (!sanitizedNumber) {
    return `https://wa.me/?text=${text}`;
  }

  return `https://wa.me/${sanitizedNumber}?text=${text}`;
}
