import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Quality Assurance",
  description:
    "Structured surface finish checks, alignment reviews, hardware verification, and export packaging controls for B2B toilet seat cover manufacturing.",
};

const CHECKPOINTS = [
  {
    code: "QA-01",
    title: "Visual Surface Inspection",
    desc: "Systematic visual review of glossy and matte moulded surfaces under bright linear lighting for finish consistency.",
  },
  {
    code: "QA-02",
    title: "Dimensional & Fit Verification",
    desc: "Checking lid-to-ring contour alignment and hinge spread geometry against approved reference samples.",
  },
  {
    code: "QA-03",
    title: "Hinge & Hardware Check",
    desc: "Reviewing hinge components, collars, bumpers, and mounting kits prior to final unit assembly and kitting.",
  },
  {
    code: "QA-04",
    title: "Pre-Dispatch Packaging Review",
    desc: "Verifying protective inner packing, accessory inclusions, labeling accuracy, and export carton integrity.",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality Assurance"
        title="Consistency At Every Inspection Gate."
        accentWord="Every Inspection"
        description="Quality assurance framed honestly around the practical inspection stages applied during production and dispatch."
      />

      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CHECKPOINTS.map((item) => (
                <div
                  key={item.code}
                  className="rounded-[22px] border border-[#D9D9D5] bg-[#F6F4EF] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#E76F36]">
                      {item.code}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#171717]" />
                  </div>
                  <h2 className="mt-5 font-display text-lg font-extrabold uppercase text-[#171717]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A56]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#E76F36]/30 bg-[#F6F4EF] p-5 font-mono text-[11px] leading-relaxed text-[#5A5A56]">
              [Important Placeholder Note — Add official ISO, load-test, or
              hinge-cycle certifications ONLY once verified documentation is
              available.]
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5]">
              <Image
                src="/images/factory-quality.jpg"
                alt="Gloved technician inspecting white toilet seat cover finish"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5]">
              <Image
                src="/images/factory-packaging.jpg"
                alt="Organized export cartons in dispatch zone"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
