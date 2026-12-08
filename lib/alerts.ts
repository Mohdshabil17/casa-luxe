// Server-side Email (Resend) and Telegram alert dispatchers + customer confirmation email.

interface LeadAlertData {
  name: string;
  phone: string;
  email?: string | null;
  need: string;
  area?: string | null;
  source?: string | null;
}

function isPlaceholder(value: string | undefined): boolean {
  if (!value || !value.trim()) return true;
  const v = value.trim().toLowerCase();
  return (
    v.includes("your_") ||
    v.includes("your-") ||
    v.includes("example.com") ||
    v.startsWith("123456789:") ||
    v === "123456789" ||
    v.includes("placeholder")
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatWhatsAppDisplay(): { display: string; href: string } {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) {
    return { display: "WhatsApp", href: "https://wa.me/" };
  }
  return {
    display: `+${digits}`,
    href: `https://wa.me/${digits}`,
  };
}

async function sendEmailAlert(lead: LeadAlertData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ALERT_EMAIL_FROM;
  const to = process.env.ALERT_EMAIL_TO;

  if (isPlaceholder(apiKey) || isPlaceholder(from) || isPlaceholder(to)) {
    console.warn("[alerts] Owner email alert skipped (Resend not configured).");
    return;
  }

  const textBody = [
    "New Casa Luxe Lead",
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Need: ${lead.need}`,
    `Area: ${lead.area || "Not specified"}`,
    `Page: ${lead.source || "/"}`,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New Casa Luxe Lead: ${lead.name} (${lead.need})`,
      text: textBody,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend owner alert error (${res.status}): ${errText}`);
  }
}

async function sendCustomerConfirmationEmail(lead: LeadAlertData): Promise<void> {
  const customerEmail = lead.email?.trim();
  if (!customerEmail) return;

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ALERT_EMAIL_FROM;

  if (isPlaceholder(apiKey) || isPlaceholder(from)) {
    console.warn("[alerts] Customer confirmation email skipped (Resend not configured).");
    return;
  }

  const wa = formatWhatsAppDisplay();
  const safeName = escapeHtml(lead.name);
  const safeNeed = escapeHtml(lead.need);
  const safeWaDisplay = escapeHtml(wa.display);

  const textBody = [
    `Dear ${lead.name},`,
    "",
    `Thank you for contacting Casa Luxe regarding ${lead.need}.`,
    "We have received your request and our team will reply to you on WhatsApp within working hours.",
    "",
    "As part of our service, we offer a complimentary home measurement across Dubai so you can review fabrics in your own light.",
    "",
    `You can also message us directly on WhatsApp at ${wa.display}.`,
    "",
    "Warm regards,",
    "Casa Luxe Dubai",
    "",
    "This email is a one-time confirmation of your request. You have not been added to any marketing list.",
  ].join("\n");

  const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>We received your request - Casa Luxe</title>
</head>
<body style="margin:0;padding:0;background-color:#EBE5DB;color:#0A0A0A;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-weight:300;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#EBE5DB;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#FFFFFF;border:1px solid #D6CDBF;">
          <tr>
            <td style="padding:40px 36px 24px 36px;border-bottom:1px solid #EBE5DB;">
              <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#9A7B4F;font-weight:300;">
                Dubai Atelier
              </p>
              <h1 style="margin:10px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;letter-spacing:0.14em;text-transform:uppercase;font-weight:400;color:#0A0A0A;">
                CASA LUXE
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 36px 36px 36px;font-size:14px;line-height:1.75;color:#0A0A0A;font-weight:300;">
              <p style="margin:0 0 18px 0;">Dear ${safeName},</p>
              <p style="margin:0 0 18px 0;color:#444444;">
                Thank you for reaching out to Casa Luxe regarding <strong style="font-weight:400;color:#0A0A0A;">${safeNeed}</strong>. We have received your request.
              </p>
              <p style="margin:0 0 18px 0;color:#444444;">
                Our specialist will reply to you on WhatsApp within working hours to arrange your complimentary home measurement anywhere in Dubai and bring fabric samples to your residence.
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;width:100%;background-color:#EBE5DB;">
                <tr>
                  <td style="padding:18px 20px;">
                    <p style="margin:0 0 4px 0;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#9A7B4F;">
                      WhatsApp Concierge
                    </p>
                    <p style="margin:0;font-size:14px;color:#0A0A0A;">
                      <a href="${wa.href}" style="color:#0A0A0A;text-decoration:none;">${safeWaDisplay}</a>
                    </p>
                  </td>
                </tr>
              </table>
              <p style="margin:24px 0 0 0;color:#0A0A0A;">Warm regards,<br />Casa Luxe Dubai</p>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 36px;background-color:#EBE5DB;border-top:1px solid #D6CDBF;font-size:11px;line-height:1.6;color:#6A6A6A;font-weight:300;">
              This message is a confirmation of your inquiry only. You have not been added to any marketing list.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [customerEmail],
      subject: "We received your request - Casa Luxe",
      text: textBody,
      html: htmlBody,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend customer confirmation error (${res.status}): ${errText}`);
  }
}

async function sendTelegramAlert(lead: LeadAlertData): Promise<void> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (isPlaceholder(botToken) || isPlaceholder(chatId)) {
    console.warn("[alerts] Telegram alert skipped (Bot not configured).");
    return;
  }

  const text = [
    "New Casa Luxe Lead",
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Need: ${lead.need}`,
    `Area: ${lead.area || "Not specified"}`,
    `Page: ${lead.source || "/"}`,
  ].join("\n");

  const res = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Telegram API error (${res.status}): ${errText}`);
  }
}

export async function dispatchLeadAlerts(lead: LeadAlertData): Promise<void> {
  const results = await Promise.allSettled([
    sendEmailAlert(lead),
    sendTelegramAlert(lead),
    sendCustomerConfirmationEmail(lead),
  ]);

  const labels = ["owner-email", "telegram", "customer-confirmation"];
  results.forEach((result, idx) => {
    if (result.status === "rejected") {
      console.warn(
        `[alerts] ${labels[idx]} failed (lead still saved):`,
        result.reason
      );
    }
  });
}
