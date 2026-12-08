// Fixed quiet-luxury header: transparent over hero, frosted white glass on scroll, full-screen beige mobile drawer.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useModals } from "@/components/ModalProvider";

const NAV_LINKS = [
  { href: "/curtains", label: "Curtains" },
  { href: "/sofas", label: "Sofas" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#atelier", label: "Atelier" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolledPastHalfHero, setScrolledPastHalfHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openQuoteModal } = useModals();

  useEffect(() => {
    function handleScroll() {
      const threshold = window.innerHeight * 0.45;
      setScrolledPastHalfHero(window.scrollY > threshold);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const useGlassBar = !isHome || scrolledPastHalfHero;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          useGlassBar
            ? "h-16 bg-white/85 backdrop-blur-md border-b border-[#0A0A0A]/10 text-[#0A0A0A]"
            : "h-20 sm:h-24 bg-transparent text-white"
        }`}
      >
        <div className="mx-auto max-w-6xl h-full px-5 sm:px-8 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="font-serif text-lg sm:text-xl uppercase tracking-[0.26em] transition-opacity hover:opacity-75"
          >
            CASA LUXE
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-1 text-[11px] font-light uppercase tracking-[0.14em] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-current after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => openQuoteModal("Curtains")}
              className={`px-5 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] border transition-colors duration-300 cursor-pointer rounded-none ${
                useGlassBar
                  ? "bg-[#0A0A0A] text-white border-[#0A0A0A] hover:bg-transparent hover:text-[#0A0A0A]"
                  : "bg-white text-[#0A0A0A] border-white hover:bg-transparent hover:text-white"
              }`}
            >
              Get a Free Quote
            </button>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 focus:outline-none cursor-pointer"
          >
            <span className="sr-only">Menu</span>
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-px bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Full-screen Beige Mobile Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#EBE5DB] text-[#0A0A0A] flex flex-col justify-between md:hidden"
        >
          <div className="h-20 px-5 flex items-center justify-between border-b border-[#D6CDBF]">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="font-serif text-lg uppercase tracking-[0.26em]"
            >
              CASA LUXE
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="text-[11px] font-light uppercase tracking-[0.14em] px-2 py-2 cursor-pointer"
            >
              Close
            </button>
          </div>

          <nav className="px-6 py-8 flex flex-col gap-6 overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-3xl uppercase tracking-[0.12em] text-[#0A0A0A] border-b border-[#D6CDBF] pb-4"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              onClick={() => setMenuOpen(false)}
              className="font-serif text-3xl uppercase tracking-[0.12em] text-[#0A0A0A] border-b border-[#D6CDBF] pb-4"
            >
              Book Visit
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openQuoteModal("Curtains");
            }}
            className="w-full bg-[#0A0A0A] text-white py-5 text-xs font-light uppercase tracking-[0.14em] rounded-none cursor-pointer"
          >
            Get a Free Quote
          </button>
        </div>
      )}
    </>
  );
}
