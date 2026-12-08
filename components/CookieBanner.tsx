// Quiet-luxury cookie notice that only enables UTM tracking after explicit user consent.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CONSENT_STORAGE_KEY,
  captureUtmIfConsented,
  clearUtmStorage,
} from "@/lib/utm";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!saved) {
      const timer = window.setTimeout(() => setVisible(true), 400);
      return () => window.clearTimeout(timer);
    }
    if (saved === "accepted") {
      captureUtmIfConsented();
    }
  }, []);

  function handleAccept() {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "accepted");
    captureUtmIfConsented();
    setVisible(false);
  }

  function handleDecline() {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "declined");
    clearUtmStorage();
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Notice"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 bg-[#EBE5DB] border border-[#D6CDBF] p-5 text-[#0A0A0A]"
    >
      <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
        Privacy &amp; Cookies
      </p>
      <p className="mt-2 text-xs font-light leading-relaxed text-[#6A6A6A]">
        We use minimal storage to remember your preferences and campaign source
        only if you accept. Read our{" "}
        <Link
          href="/privacy"
          className="text-[#0A0A0A] underline underline-offset-4"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={handleAccept}
          className="bg-[#0A0A0A] text-white border border-[#0A0A0A] px-5 py-2 text-[10px] font-light uppercase tracking-[0.14em] hover:bg-transparent hover:text-[#0A0A0A] transition-colors cursor-pointer rounded-none"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={handleDecline}
          className="bg-transparent text-[#0A0A0A] border border-[#0A0A0A]/40 px-5 py-2 text-[10px] font-light uppercase tracking-[0.14em] hover:border-[#0A0A0A] transition-colors cursor-pointer rounded-none"
        >
          Decline
        </button>
      </div>
    </aside>
  );
}
