import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Download,
  Globe2,
  Layers,
  Wrench,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import BrandLogo from "@/components/BrandLogo";
import { company } from "@/data/company";
import { CATALOGUE_PDF_URL } from "@/data/products";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "GLINT INNOVATION is a toilet seat cover manufacturing company based in Morbi, Gujarat, India with in-house manufacturing facility and machinery.",
};

const CAPABILITIES = [
  {
    icon: Layers,
    title: "In-House Production",
    desc: "Own manufacturing facility and machinery focused on material preparation, moulding, finishing, assembly, and quality inspection.",
  },
  {
    icon: Wrench,
    title: "OEM & Private Label",
    desc: "Supporting business partners with custom designs, colour coordination, hardware pairing, and branded packaging.",
  },
  {
    icon: Building2,
    title: "Wholesale & Distribution",
    desc: "Structured B2B manufacturing workflow for wholesalers, distributors, retail chains, builders, and project buyers.",
  },
  {
    icon: Globe2,
    title: "Morbi, Gujarat Base",
    desc: "Located in Morbi, Gujarat, India — serving domestic markets and international importers seeking dependable supply.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About GLINT INNOVATION"
        title="Manufacturing Excellence. Designed For Everyday Comfort."
        accentWord="Everyday Comfort."
        description="A toilet seat cover manufacturing company based in Morbi, Gujarat, India — focused on in-house production, product quality, and precision manufacturing."
      />

      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5]">
              <Image
                src="/images/factory-moulding.jpg"
                alt="Glint Innovation LLP in-house manufacturing press hall"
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
                {company.legalName}
              </span>
              <h2 className="mt-2 font-display-tight text-[clamp(2rem,4vw,3.2rem)] uppercase text-[#171717]">
                Building Quality Through Manufacturing.
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#5A5A56]">
              <p>
                GLINT INNOVATION is a toilet seat cover manufacturing company
                based in Morbi, Gujarat, India.
              </p>
              <p>
                With our own manufacturing facility and machinery, we focus on
                in-house production, product quality and precision
                manufacturing.
              </p>
              <p>
                From material preparation and moulding to finishing, assembly
                and quality inspection, our manufacturing operations are focused
                on delivering reliable toilet seat solutions.
              </p>
              <p>
                We work with wholesalers, distributors, importers and business
                partners seeking dependable toilet seat cover manufacturing and
                OEM solutions.
              </p>
            </div>

            <div className="border-l-2 border-[#E76F36] pl-4">
              <p className="font-display text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#171717]">
                GLINT INNOVATION – Building Quality Through Manufacturing.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/manufacturing"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#E76F36]"
              >
                Explore Manufacturing
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={CATALOGUE_PDF_URL}
                download
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717] transition-colors hover:border-[#171717]"
              >
                <Download className="h-4 w-4" />
                Download Catalogue PDF
              </a>
            </div>
          </div>
        </div>
      </section>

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
