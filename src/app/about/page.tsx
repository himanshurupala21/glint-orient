import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Globe2, Layers, Wrench } from "lucide-react";
import PageHero from "@/components/PageHero";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import BrandLogo from "@/components/BrandLogo";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description: `Discover ${company.legalName} — specialized toilet seat cover manufacturing in Morbi, Gujarat for domestic and international B2B supply.`,
};

const CAPABILITIES = [
  {
    icon: Layers,
    title: "Manufacturing Specialization",
    desc: "Focused exclusively on toilet seat covers, matching lids, soft-close hardware assemblies, and mounting kits.",
  },
  {
    icon: Wrench,
    title: "OEM & Private Label",
    desc: "Structured customization supporting ceramic pan matching, surface finishes, colour runs, and branded packaging.",
  },
  {
    icon: Building2,
    title: "B2B Business Model",
    desc: "Dedicated wholesale and project partnership workflow for distributors, retail chains, builders, and sanitaryware brands.",
  },
  {
    icon: Globe2,
    title: "Domestic & Export Supply",
    desc: "Operating from Morbi, Gujarat — India’s sanitaryware and ceramics hub — serving domestic and global buyers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Glint Innovation"
        title="Precision Built For Everyday Spaces."
        accentWord="Precision"
        description="Based in Morbi, Gujarat, Glint Innovation LLP pairs focused industrial design discipline with structured B2B toilet seat cover manufacturing."
      />

      {/* Company Introduction & Brand Identity */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5]">
              <Image
                src="/images/factory-moulding.jpg"
                alt="Glint Innovation LLP manufacturing press hall"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D9D9D5]">
                <Image
                  src="/images/factory-quality.jpg"
                  alt="Surface finish inspection under linear light"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D9D9D5]">
                <Image
                  src="/images/factory-packaging.jpg"
                  alt="Export carton staging area"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center rounded-2xl border border-[#D9D9D5] bg-[#F6F4EF] px-6 py-4">
              <BrandLogo variant="stacked" />
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
                Company Philosophy
              </span>
              <h2 className="mt-2 font-display-tight text-[clamp(2rem,4vw,3.3rem)] uppercase text-[#171717]">
                Focused Craftsmanship. Dependable Supply.
              </h2>
            </div>

            <p className="text-[15px] sm:text-base leading-relaxed text-[#5A5A56]">
              {company.shortDescription}
            </p>

            <p className="text-[15px] leading-relaxed text-[#5A5A56]">
              Every product series is shaped around clean silhouette alignment,
              thoughtful ergonomics, hardware compatibility, and protective
              packaging — helping our wholesale and OEM partners deliver
              consistent quality across their markets.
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

      {/* Capabilities Grid */}
      <section className="border-t border-[#D9D9D5] bg-[#F6F4EF] py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-[24px] border border-[#D9D9D5] bg-white p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171717] text-[#E76F36]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-extrabold uppercase text-[#171717]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A56]">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      <FinalCtaSection />
    </>
  );
}
