// Floating round black WhatsApp button with thin white ring that opens the WhatsApp modal.
"use client";

import { useModals } from "@/components/ModalProvider";

export function FloatingWhatsApp() {
  const { openWhatsAppModal } = useModals();

  return (
    <button
      type="button"
      onClick={() => openWhatsAppModal("Curtains")}
      aria-label="Open WhatsApp consultation form"
      className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-[#0A0A0A] text-white ring-1 ring-white/85 flex items-center justify-center transition-transform duration-300 hover:scale-105 cursor-pointer"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    </button>
  );
}
