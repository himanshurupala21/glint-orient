import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import BrandLogo from "@/components/BrandLogo";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Connect with ${company.name} for B2B toilet seat cover wholesale, catalogue requests, distributor partnerships, and OEM enquiries.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Speak With Our Team."
        accentWord="Our Team."
        description="Domestic wholesale, international export enquiries, catalogue requests, and OEM manufacturing discussions — reach us directly or submit your brief below."
      />

      <section className="bg-[#F6F4EF] py-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          {/* Contact info cards */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex flex-col items-center justify-center rounded-[24px] border border-[#D9D9D5] bg-white px-6 py-7 text-center">
              <BrandLogo variant="stacked" />
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5A56]">
                {company.legalName} · {company.tagline}
              </p>
            </div>

            <div className="rounded-[24px] border border-[#D9D9D5] bg-[#171717] p-7 text-[#F6F4EF]">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E76F36]">
                Direct Channels
              </p>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-1 shrink-0 text-[#E76F36]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Email
                    </p>
                    <a
                      href={`mailto:${company.email}`}
                      className="mt-0.5 block font-medium hover:text-[#E76F36] transition-colors"
                    >
                      {company.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-1 shrink-0 text-[#E76F36]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Phone
                    </p>
                    <a
                      href={`tel:${company.phone.replace(/\s+/g, "")}`}
                      className="mt-0.5 block font-medium hover:text-[#E76F36] transition-colors"
                    >
                      {company.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="h-4 w-4 mt-1 shrink-0 text-[#E76F36]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      WhatsApp
                    </p>
                    <a
                      href={company.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block font-medium hover:text-[#E76F36] transition-colors"
                    >
                      {company.whatsapp}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#E76F36]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Facility Address
                    </p>
                    <p className="mt-0.5 leading-relaxed text-[#D9D9D5]/85">
                      {company.address.street}
                      <br />
                      {company.address.city}, {company.address.region}
                      <br />
                      {company.address.country} {company.address.postalCode}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-4 w-4 mt-1 shrink-0 text-[#E76F36]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Hours
                    </p>
                    <p className="mt-0.5 text-[#D9D9D5]/85">
                      {company.businessHours}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-[24px] border border-[#D9D9D5] bg-white p-6 font-mono text-[11px] leading-relaxed text-[#5A5A56]">
              {company.dataNotice}
            </div>
          </div>

          <div className="lg:col-span-8">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
