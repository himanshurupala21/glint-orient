import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#171717] py-28 lg:py-40 text-[#F6F4EF]">
      {/* Dramatic editorial toilet seat silhouette background */}
      <Image
        src="/images/cta-dark-seat.jpg"
        alt="White moulded toilet seat cover silhouette"
        fill
        sizes="100vw"
        className="object-cover object-right opacity-85"
      />
      {/* Left gradient scrim ensuring crystal clear headline contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/82 to-[#171717]/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E76F36]">
            09 · Start Your Enquiry
          </span>
          <h2 className="mt-5 font-display-tight text-[clamp(2.9rem,6.8vw,5.8rem)] uppercase">
            Let&apos;s Build
            <br />
            Something <span className="text-[#E76F36]">Better.</span>
          </h2>
          <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#D9D9D5]/90">
            Looking for a reliable toilet seat cover manufacturing partner?
            Let&apos;s discuss your requirements.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/quote"
              className="group inline-flex items-center gap-3 rounded-full bg-[#E76F36] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#d45d25]"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#171717]/40 px-8 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#F6F4EF] backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#171717]"
            >
              Contact Our Team
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
