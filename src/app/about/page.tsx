import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import BrandLogo from "@/components/BrandLogo";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${company.name} — toilet seat cover manufacturing, industrial design discipline, and B2B sanitaryware supply.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Our Company"
        title="Precision Built For Everyday Spaces."
        accentWord="Precision"
        description="We focus on thoughtful industrial design, consistent moulding quality, and dependable B2B manufacturing support for domestic and international sanitaryware buyers."
      />

      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5]">
              <Image
                src="/images/factory-moulding.jpg"
                alt="Modern toilet seat cover moulding hall"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center rounded-2xl border border-[#D9D9D5] bg-[#F6F4EF] px-6 py-4">
              <BrandLogo variant="stacked" />
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
                Company Overview
              </span>
              <h2 className="mt-2 font-display-tight text-[clamp(2rem,4vw,3.3rem)] uppercase text-[#171717]">
                Focused Exclusively On Toilet Seat Manufacturing.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#5A5A56]">
              {company.shortDescription}
            </p>
            <p className="rounded-2xl border border-[#D9D9D5] bg-[#F6F4EF] p-5 font-mono text-[11px] leading-relaxed text-[#5A5A56]">
              [Editable Company Story — Add your verified founding background,
              facility location, manufacturing philosophy, and export markets
              here. Do not add unverified years of experience, capacity numbers,
              or certifications.]
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/manufacturing"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#E76F36]"
              >
                Our Manufacturing Process
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717] transition-colors hover:border-[#171717]"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      <FinalCtaSection />
    </>
  );
}
