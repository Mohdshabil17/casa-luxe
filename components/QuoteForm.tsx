// Standalone /quote page form connected to /api/leads with photo upload, honeypot, and WhatsApp continuation.
"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { getLeadAttribution } from "@/lib/utm";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const CATEGORY_CHIPS = ["Curtains", "Sofas", "Both"];
const PROPERTY_CHIPS = ["Villa", "Apartment", "Office"];
const TIMING_CHIPS = ["Immediate", "Within 1 Month", "Planning Ahead"];

export function QuoteForm() {
  const [category, setCategory] = useState("Curtains");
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
    formStartedAtRef.current = Date.now();
  }, []);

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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

  if (submitted) {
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
      <div className="bg-[#EBE5DB] border border-[#D6CDBF] p-10 text-center">
        <h2 className="font-serif text-3xl uppercase tracking-[0.04em] text-[#0A0A0A]">
          Request Received
        </h2>
        <p className="mt-4 text-xs font-light leading-relaxed text-[#6A6A6A] max-w-md mx-auto">
          Thank you, {name}. Your inquiry is saved and our Dubai specialist will
          reach out shortly.
        </p>
        <a
          href={whatsappContinueUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block bg-[#0A0A0A] text-white border border-[#0A0A0A] px-8 py-4 text-[11px] font-light uppercase tracking-[0.14em] hover:bg-transparent hover:text-[#0A0A0A] transition-colors rounded-none"
        >
          Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#EBE5DB] border border-[#D6CDBF] p-6 sm:p-10 space-y-6"
    >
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
        <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A] mb-2.5">
          Looking For
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORY_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setCategory(chip)}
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

      <div>
        <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A] mb-2.5">
          Space Type
        </p>
        <div className="flex flex-wrap gap-2">
          {PROPERTY_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setPropertyType(chip)}
              className={`px-4 py-2 text-[11px] font-light uppercase tracking-[0.14em] border transition-colors cursor-pointer rounded-none ${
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
        <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A] mb-2.5">
          Timing
        </p>
        <div className="flex flex-wrap gap-2">
          {TIMING_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setTiming(chip)}
              className={`px-4 py-2 text-[11px] font-light uppercase tracking-[0.14em] border transition-colors cursor-pointer rounded-none ${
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="page-quote-name"
            className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
          >
            Your Name *
          </label>
          <input
            id="page-quote-name"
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
          <label
            htmlFor="page-quote-phone"
            className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
          >
            UAE Mobile (+971) *
          </label>
          <input
            id="page-quote-phone"
            type="tel"
            required
            maxLength={24}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 50 123 4567"
            className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2.5 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="page-quote-email"
            className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
          >
            Email (Optional)
          </label>
          <input
            id="page-quote-email"
            type="email"
            maxLength={120}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2.5 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="page-quote-area"
            className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
          >
            Dubai Community / Area
          </label>
          <input
            id="page-quote-area"
            type="text"
            maxLength={100}
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g., Palm Jumeirah, Downtown"
            className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2.5 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="page-quote-message"
          className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
        >
          Project Notes (Optional)
        </label>
        <input
          id="page-quote-message"
          type="text"
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Window count, sofa size, or preferred visit time"
          className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2.5 text-sm font-light text-[#0A0A0A] placeholder:text-[#6A6A6A]/50 focus:border-[#0A0A0A] focus:outline-none rounded-none"
        />
      </div>

      <div>
        <label
          htmlFor="page-quote-photos"
          className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
        >
          Room Photos (Optional — up to 5 images, max 5 MB each)
        </label>
        <input
          id="page-quote-photos"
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
            className="text-[#0A0A0A] underline underline-offset-4"
          >
            Privacy Policy
          </Link>{" "}
          and consent to Casa Luxe saving my details to arrange a complimentary
          home measurement.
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
  );
}
