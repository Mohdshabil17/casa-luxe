// WhatsApp popup saving the lead via /api/leads (with consent & anti-spam) before opening WhatsApp.
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useModals } from "@/components/ModalProvider";
import { getLeadAttribution } from "@/lib/utm";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const NEEDS = ["Curtains", "Sofas", "Both"];

export function WhatsAppModal() {
  const { whatsappOpen, whatsappPresetNeed, closeWhatsAppModal } = useModals();
  const [name, setName] = useState("");
  const [needOverride, setNeedOverride] = useState<string | null>(null);
  const need = needOverride ?? whatsappPresetNeed;
  const [mobile, setMobile] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    if (!whatsappOpen) return;
    formStartedAtRef.current = Date.now();
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeWhatsAppModal();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [whatsappOpen, closeWhatsAppModal]);

  if (!whatsappOpen) return null;

  const whatsappUrl = getWhatsAppUrl(
    [
      "Hello Casa Luxe,",
      `Name: ${name}`,
      `Need: ${need}`,
      `Mobile: ${mobile}`,
    ].join("\n")
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!consent) {
      setError("Please tick the privacy consent box before continuing.");
      return;
    }

    setSubmitting(true);
    try {
      const attr = getLeadAttribution();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: mobile,
          need,
          source: attr.source,
          utm_source: attr.utm_source,
          utm_campaign: attr.utm_campaign,
          utm_content: attr.utm_content,
          consent: true,
          website,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "Unable to save your details.");
        return;
      }

      setSubmitted(true);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetAndClose() {
    setSubmitted(false);
    setError("");
    setNeedOverride(null);
    closeWhatsAppModal();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Consultation"
      onClick={resetAndClose}
      className="fixed inset-0 z-50 bg-[#0A0A0A]/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white text-[#0A0A0A] p-6 sm:p-9"
      >
        <div className="flex items-center justify-between border-b border-[#D6CDBF] pb-4">
          <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
            Direct Concierge
          </p>
          <button
            type="button"
            onClick={resetAndClose}
            className="text-[11px] font-light uppercase tracking-[0.14em] text-[#6A6A6A] hover:text-[#0A0A0A] cursor-pointer"
          >
            Close
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <h2 className="font-serif text-3xl uppercase tracking-[0.04em] text-[#0A0A0A]">
              Ready on WhatsApp
            </h2>
            <p className="mt-3 text-xs font-light text-[#6A6A6A]">
              Your details are saved. Click below if WhatsApp did not open
              automatically.
            </p>
            <div className="mt-7 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#0A0A0A] text-white border border-[#0A0A0A] py-4 text-[11px] font-light uppercase tracking-[0.14em] hover:bg-transparent hover:text-[#0A0A0A] transition-colors rounded-none"
              >
                Continue on WhatsApp
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full border border-[#D6CDBF] py-3.5 text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer rounded-none"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="mt-6 font-serif text-3xl uppercase tracking-[0.04em] text-[#0A0A0A]">
              WhatsApp Us
            </h2>
            <p className="mt-2 text-xs font-light text-[#6A6A6A]">
              Share your details to open WhatsApp with a ready message.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <label
                  htmlFor="wa-name"
                  className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
                >
                  Your Name *
                </label>
                <input
                  id="wa-name"
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2.5 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
                />
              </div>

              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A] mb-2.5">
                  Your Need
                </p>
                <div className="flex flex-wrap gap-2">
                  {NEEDS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setNeedOverride(item)}
                      className={`px-4 py-2 text-[11px] font-light uppercase tracking-[0.14em] border transition-colors cursor-pointer rounded-none ${
                        need === item
                          ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                          : "bg-transparent text-[#0A0A0A] border-[#D6CDBF] hover:border-[#0A0A0A]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="wa-mobile"
                  className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
                >
                  UAE Mobile (+971) *
                </label>
                <input
                  id="wa-mobile"
                  type="tel"
                  required
                  maxLength={24}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+971 50 123 4567"
                  className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2.5 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#0A0A0A] rounded-none"
                />
                <span className="text-xs font-light leading-relaxed text-[#6A6A6A]">
                  I agree to the{" "}
                  <Link
                    href="/privacy"
                    onClick={resetAndClose}
                    className="text-[#0A0A0A] underline underline-offset-4"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and consent to Casa Luxe saving my inquiry.
                </span>
              </label>

              {error && (
                <p role="alert" className="text-xs font-light text-[#9A7B4F]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={!consent || submitting}
                className="w-full bg-[#0A0A0A] text-white border border-[#0A0A0A] py-4 text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-transparent hover:text-[#0A0A0A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer rounded-none"
              >
                {submitting ? "Saving..." : "Continue to WhatsApp"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
