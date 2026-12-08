// Privacy Policy page explaining data collection, private photo storage, cookies, and deletion rights.

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Casa Luxe Dubai collects, protects, and deletes your quote and consultation data.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white mx-auto max-w-3xl px-5 sm:px-8 pt-28 pb-20 sm:pt-36 sm:pb-28">
      <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
        Privacy &amp; Data Protection
      </p>
      <h1 className="mt-3 font-serif text-4xl sm:text-5xl uppercase tracking-[0.04em] text-[#0A0A0A]">
        Privacy Policy
      </h1>

      <div className="mt-10 space-y-8 text-sm font-light leading-relaxed text-[#6A6A6A]">
        <section>
          <h2 className="font-serif text-2xl uppercase tracking-[0.04em] text-[#0A0A0A]">
            1. Information We Collect
          </h2>
          <p className="mt-3">
            When you request a quote or WhatsApp consultation, we collect only
            the details you choose to share: your name, UAE mobile number,
            optional email address, Dubai community, project preferences, and
            optional room photos.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl uppercase tracking-[0.04em] text-[#0A0A0A]">
            2. How We Use &amp; Store Your Data
          </h2>
          <p className="mt-3">
            Your inquiry is used solely to schedule your complimentary home
            measurement, prepare your quotation, and communicate with you. Room
            photos are stored in a private, access-controlled storage bucket
            accessible only to authorized Casa Luxe administrators.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl uppercase tracking-[0.04em] text-[#0A0A0A]">
            3. Cookies &amp; Campaign Attribution
          </h2>
          <p className="mt-3">
            We only record campaign UTM parameters after you click
            &ldquo;Accept&rdquo; on our cookie notice. If you decline, no
            campaign tracking data is stored.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl uppercase tracking-[0.04em] text-[#0A0A0A]">
            4. Delete My Data
          </h2>
          <p className="mt-3">
            You may request a copy or permanent deletion of your inquiry and
            uploaded photos at any time by emailing{" "}
            <span className="text-[#0A0A0A]">
              [atelier@casaluxe.ae — Replace with your contact email]
            </span>{" "}
            or messaging us on WhatsApp with the phone number used in your
            request. We will delete your record and associated storage files
            within 7 business days.
          </p>
        </section>
      </div>
    </div>
  );
}
