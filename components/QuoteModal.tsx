// Quote popup modal with chips, UAE phone validation, photo upload, honeypot, and WhatsApp continuation.
"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useModals } from "@/components/ModalProvider";
import { getLeadAttribution } from "@/lib/utm";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const CATEGORY_CHIPS = ["Curtains", "Sofas", "Both"];
const PROPERTY_CHIPS = ["Villa", "Apartment", "Office"];
const TIMING_CHIPS = ["Immediate", "Within 1 Month", "Planning Ahead"];

export function QuoteModal() {
  const { quoteOpen, quotePresetCategory, closeQuoteModal } = useModals();

  const [categoryOverride, setCategoryOverride] = useState<string | null>(null);
  const category = categoryOverride ?? quotePresetCategory;
  const [propertyType, setPropertyType] = useState("Villa");
  const [timing, setTiming] = useState("Immediate");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    if (!quoteOpen) return;
    formStartedAtRef.current = Date.now();
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeQuoteModal();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quoteOpen, closeQuoteModal]);

  if (!quoteOpen) return null;

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length > 5) {
      setError("Please select up to 5 photos.");
      return;
    }
    for (const file of selected) {
      if (file.size > 5 * 1024 * 1024) {
        setError(`"${file.name}" exceeds 5 MB.`);
        return;
      }
    }
    setError("");
    setPhotos(selected);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!consent) {
      setError("Please tick the privacy consent box before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const attr = getLeadAttribution();
      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("property_type", propertyType);
      formData.append("area", area);
      formData.append("need", category);
      formData.append("timing", timing);
      formData.append("message", message);
      formData.append("source", attr.source);
      formData.append("utm_source", attr.utm_source);
      formData.append("utm_campaign", attr.utm_campaign);
      formData.append("utm_content", attr.utm_content);
      formData.append("consent", String(consent));
      formData.append("website", website);
      formData.append("formStartedAt", String(formStartedAtRef.current));
      photos.forEach((file) => formData.append("photos", file));

      const response = await fetch("/api/leads", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "Unable to save your request.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetAndClose() {
    setSubmitted(false);
    setError("");
    setCategoryOverride(null);
    setPhotos([]);
    closeQuoteModal();
  }

  const whatsappContinueUrl = getWhatsAppUrl(
    [
      "Hello Casa Luxe, I just submitted a quote request.",
      `Name: ${name}`,
      `Need: ${category} (${propertyType})`,
      area ? `Area: ${area}` : "",
      `Timing: ${timing}`,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Get a Free Quote"
      onClick={resetAndClose}
      className="fixed inset-0 z-50 bg-[#0A0A0A]/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-white text-[#0A0A0A] p-6 sm:p-10 my-auto"
      >
        <div className="flex items-center justify-between border-b border-[#D6CDBF] pb-4">
          <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
            Complimentary Visit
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
          <div className="py-10 text-center">
            <h2 className="font-serif text-3xl uppercase tracking-[0.04em] text-[#0A0A0A]">
              Request Received
            </h2>
            <p className="mt-4 text-xs font-light leading-relaxed text-[#6A6A6A] max-w-sm mx-auto">
              Thank you, {name}. Your details are saved and our Dubai specialist
              will reach out shortly.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappContinueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#0A0A0A] text-white border border-[#0A0A0A] px-7 py-3.5 text-[11px] font-light uppercase tracking-[0.14em] hover:bg-transparent hover:text-[#0A0A0A] transition-colors rounded-none"
              >
                Continue on WhatsApp
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full sm:w-auto border border-[#D6CDBF] px-7 py-3.5 text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer rounded-none"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <h2 className="font-serif text-3xl uppercase tracking-[0.04em] text-[#0A0A0A]">
              Get a Free Quote
            </h2>

            {/* Honeypot (hidden from users) */}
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
              <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A] mb-2">
                Looking For
              </p>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setCategoryOverride(chip)}
                    className={`px-4 py-2 text-[11px] font-light uppercase tracking-[0.14em] border transition-colors cursor-pointer rounded-none ${
                      category === chip
                        ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                        : "bg-transparent text-[#0A0A0A] border-[#D6CDBF] hover:border-[#0A0A0A]"
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A] mb-2">
                  Space Type
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROPERTY_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setPropertyType(chip)}
                      className={`px-3 py-1.5 text-[10px] font-light uppercase tracking-[0.14em] border transition-colors cursor-pointer rounded-none ${
                        propertyType === chip
                          ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                          : "bg-transparent text-[#0A0A0A] border-[#D6CDBF] hover:border-[#0A0A0A]"
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A] mb-2">
                  Timing
                </p>
                <div className="flex flex-wrap gap-2">
                  {TIMING_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setTiming(chip)}
                      className={`px-3 py-1.5 text-[10px] font-light uppercase tracking-[0.14em] border transition-colors cursor-pointer rounded-none ${
                        timing === chip
                          ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                          : "bg-transparent text-[#0A0A0A] border-[#D6CDBF] hover:border-[#0A0A0A]"
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div>
                <label
                  htmlFor="modal-quote-name"
                  className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
                >
                  Name *
                </label>
                <input
                  id="modal-quote-name"
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-quote-phone"
                  className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
                >
                  UAE Mobile (+971) *
                </label>
                <input
                  id="modal-quote-phone"
                  type="tel"
                  required
                  maxLength={24}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+971 50 123 4567"
                  className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="modal-quote-email"
                  className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
                >
                  Email (Optional)
                </label>
                <input
                  id="modal-quote-email"
                  type="email"
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-quote-area"
                  className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
                >
                  Dubai Community
                </label>
                <input
                  id="modal-quote-area"
                  type="text"
                  maxLength={100}
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Palm Jumeirah, Downtown..."
                  className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-quote-message"
                className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
              >
                Notes (Optional)
              </label>
              <input
                id="modal-quote-message"
                type="text"
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Window count, sofa dimensions, or preferred time"
                className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-quote-photos"
                className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
              >
                Room Photos (Optional — up to 5 images, max 5 MB each)
              </label>
              <input
                id="modal-quote-photos"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                multiple
                onChange={handleFileChange}
                className="mt-2 block w-full text-xs font-light text-[#6A6A6A] file:mr-4 file:border file:border-[#0A0A0A] file:bg-transparent file:px-3 file:py-1.5 file:text-[10px] file:uppercase file:tracking-[0.14em] file:text-[#0A0A0A]"
              />
              {photos.length > 0 && (
                <p className="mt-1.5 text-[11px] font-light text-[#9A7B4F]">
                  {photos.length} photo{photos.length > 1 ? "s" : ""} selected
                </p>
              )}
            </div>

            <label className="flex items-start gap-3 cursor-pointer pt-1">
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
              {submitting ? "Saving..." : "Submit Quote Request"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
