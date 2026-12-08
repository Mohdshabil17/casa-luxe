// Root layout loading Italiana & Poppins, ModalProvider, Header, Footer, and popups.

import type { Metadata } from "next";
import { Italiana, Poppins } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ModalProvider } from "@/components/ModalProvider";
import { QuoteModal } from "@/components/QuoteModal";
import { WhatsAppModal } from "@/components/WhatsAppModal";
import { CookieBanner } from "@/components/CookieBanner";
import "./globals.css";

const italiana = Italiana({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italiana",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://casaluxe.ae";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Casa Luxe Dubai | Custom & Ready-Made Curtains and Sofas",
    template: "%s | Casa Luxe Dubai",
  },
  description:
    "Made to Measure. Made to Last. Quiet-luxury custom and ready-made curtains and sofas in Dubai with complimentary home measurement.",
  openGraph: {
    title: "Casa Luxe Dubai | Made to Measure. Made to Last.",
    description:
      "Bespoke and ready-made curtains and sofas tailored for Dubai residences.",
    type: "website",
    locale: "en_AE",
    siteName: "Casa Luxe",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${italiana.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0A0A0A] font-sans font-light">
        <ModalProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <CookieBanner />
          <QuoteModal />
          <WhatsAppModal />
        </ModalProvider>
      </body>
    </html>
  );
}
