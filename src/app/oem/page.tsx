import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import OemSection from "@/components/OemSection";
import Product3DViewer from "@/components/Product3DViewer";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "OEM & Private Label",
  description:
    "Partner with us for OEM toilet seat cover manufacturing, private-label branding, custom packaging, and B2B wholesale supply.",
};

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Share Product Brief",
    desc: "Send your ceramic pan reference, CAD drawing, physical sample, target material, and estimated volume.",
  },
  {
    num: "02",
    title: "Feasibility & Quotation",
    desc: "Review tooling options, hinge pairings, surface finishes, packaging formats, and commercial terms.",
  },
  {
    num: "03",
    title: "Sampling & Branding",
    desc: "Align colour direction, lid print or label positioning, instruction inserts, and retail box artwork.",
  },
  {
    num: "04",
    title: "Production & Export Dispatch",
    desc: "Confirmed batch scheduling, inspection review, master carton packing, and B2B dispatch coordination.",
  },
];

export default function OemPage() {
  return (
    <>
      <PageHero
        eyebrow="OEM & Private Label"
        title="Your Brand. Our Manufacturing."
        accentWord="Our Manufacturing."
        description="A structured manufacturing partnership workflow for sanitaryware brands, wholesalers, importers, and retail chains seeking customized toilet seat cover solutions."
        dark
      />

      <OemSection />

      <section className="bg-[#F6F4EF] py-20 lg:py-28 border-t border-[#D9D9D5]">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
                Collaboration Workflow
              </span>
              <h2 className="mt-3 font-display-tight text-[clamp(2.2rem,4.6vw,4rem)] uppercase text-[#171717]">
                From Brief To Container.
              </h2>
            </div>
            <Link
              href="/quote?category=oem"
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#E76F36]"
            >
              Start OEM Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-[24px] border border-[#D9D9D5] bg-white p-7"
              >
                <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#E76F36]">
                  {step.num}
                </span>
                <h3 className="mt-8 font-display text-xl font-extrabold uppercase text-[#171717]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5A56]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Product3DViewer />
      <FinalCtaSection />
    </>
  );
}
