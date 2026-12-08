// Near-black architectural footer with thin white typography, address, phones, and emails.

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <p className="font-serif text-xl uppercase tracking-[0.26em] text-white">
              CASA LUXE
            </p>
            <p className="mt-4 text-xs font-extralight leading-relaxed text-white/70 max-w-xs">
              Made-to-measure and ready-made curtains and sofas, tailored in
              Dubai for private residences.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
              Collections
            </p>
            <ul className="mt-4 space-y-3 text-xs font-extralight text-white/80">
              <li>
                <Link
                  href="/curtains"
                  className="transition-colors hover:text-white"
                >
                  Custom &amp; Ready-Made Curtains
                </Link>
              </li>
              <li>
                <Link
                  href="/sofas"
                  className="transition-colors hover:text-white"
                >
                  Custom &amp; Ready-Made Sofas
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="transition-colors hover:text-white"
                >
                  Project Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="transition-colors hover:text-white"
                >
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5">
            <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
              Dubai Atelier
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-extralight text-white/80 leading-relaxed">
              <div>
                <p className="text-white/50 uppercase tracking-[0.14em] text-[10px] mb-1">
                  Address
                </p>
                <p>[Showroom / Atelier Address Placeholder]</p>
                <p>Dubai, United Arab Emirates</p>
              </div>
              <div>
                <p className="text-white/50 uppercase tracking-[0.14em] text-[10px] mb-1">
                  Contact
                </p>
                <p>[+971 XX XXX XXXX — Phone Placeholder]</p>
                <p>[atelier@casaluxe.ae — Email Placeholder]</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-extralight uppercase tracking-[0.14em] text-white/55">
          <p>CASA LUXE DUBAI</p>
          <p>Made to Measure. Made to Last.</p>
        </div>
      </div>
    </footer>
  );
}
