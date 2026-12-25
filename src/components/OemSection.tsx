import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

const OEM_POINTS = [
  "Custom product requirements",
  "Branding and packaging possibilities",
  "Product customization",
  "Bulk manufacturing enquiries",
  "Distributor partnerships",
];

export default function OemSection() {
  return (
    <section className="relative bg-[#171717] py-24 lg:py-32 text-[#F6F4EF] overflow-hidden">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
        {/* Left copy */}
        <div className="lg:col-span-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
            07 · OEM & Private Label
          </span>
          <h2 className="mt-4 font-display-tight text-[clamp(2.6rem,5.8vw,4.9rem)] uppercase">
            Your Brand.
            <br />
            <span className="text-[#D6C2A4]">Our Manufacturing.</span>
          </h2>
          <p className="mt-6 max-w-lg text-[15px] sm:text-base leading-relaxed text-[#D9D9D5]/85">
            Looking for a manufacturing partner for your toilet seat cover
            business? We support business buyers with product customization and
            OEM manufacturing enquiries.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {OEM_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#F6F4EF]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E76F36] text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/quote?category=oem"
              className="group inline-flex items-center gap-3 rounded-full bg-[#E76F36] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#d45d25]"
            >
              Discuss Your Requirements
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/oem"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#F6F4EF] transition-colors hover:border-white"
            >
              OEM Overview
            </Link>
          </div>
        </div>

        {/* Right visual: Exploded OEM components flat-lay */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/15 bg-[#F6F4EF]">
            <Image
              src="/images/product-oem.jpg"
              alt="Exploded toilet seat cover OEM components including lid, seat ring, stainless hinges, and mounting hardware"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-5 right-5 rounded-full bg-[#171717] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D6C2A4]">
              Modular OEM Kit Architecture
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
