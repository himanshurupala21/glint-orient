import React from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company } from "@/data/company";
import { footerNav } from "@/data/navigation";
import { CATALOGUE_PDF_URL } from "@/data/products";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-[#F6F4EF] border-t border-white/10">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-16 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block" aria-label={`${company.legalName} Home`}>
              <BrandLogo variant="stacked" inverted />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#D9D9D5]/80">
              {company.shortDescription}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={company.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F6F4EF] transition-colors hover:border-[#E76F36] hover:bg-[#E76F36]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={company.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F6F4EF] transition-colors hover:border-[#E76F36] hover:bg-[#E76F36]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F6F4EF] transition-colors hover:border-[#E76F36] hover:bg-[#E76F36]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D6C2A4]">
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#D9D9D5]/80 transition-colors hover:text-[#E76F36]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D6C2A4]">
              Product Categories
            </h3>
            <ul className="space-y-2.5">
              {footerNav.categories.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#D9D9D5]/80 transition-colors hover:text-[#E76F36]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D6C2A4]">
              Contact & Enquiries
            </h3>
            <ul className="space-y-3 text-sm text-[#D9D9D5]/80">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[#E76F36]" />
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-white transition-colors"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#E76F36]" />
                <a
                  href={`tel:${company.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {company.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="h-4 w-4 mt-0.5 shrink-0 text-[#E76F36]" />
                <a
                  href={company.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {company.whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#E76F36]" />
                <span className="leading-relaxed">
                  {company.address.street}, {company.address.city},{" "}
                  {company.address.region}, {company.address.country}{" "}
                  {company.address.postalCode}
                </span>
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#E76F36] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#d45d25]"
              >
                Request a Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={CATALOGUE_PDF_URL}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#F6F4EF] transition-colors hover:border-[#E76F36] hover:text-[#E76F36]"
              >
                <Download className="h-3.5 w-3.5" />
                Catalogue PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#D9D9D5]/55">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {footerNav.support.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#F6F4EF]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Editable brand display wordmark */}
        <div className="mt-12 overflow-hidden select-none pointer-events-none">
          <p className="font-display-tight text-[clamp(2.4rem,8.4vw,7.4rem)] uppercase text-white/[0.045] text-center whitespace-nowrap">
            {company.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
