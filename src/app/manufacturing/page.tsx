import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import PageHero from "@/components/PageHero";
import ManufacturingSection from "@/components/ManufacturingSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import { CATALOGUE_PDF_URL } from "@/data/products";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "In-house toilet seat cover manufacturing in Morbi, Gujarat — watch our production workflow video and explore our six-stage manufacturing process.",
};

const GALLERY = [
  {
    src: "/images/factory-moulding.jpg",
    title: "Production Floor & Press Hall",
    caption: "In-house manufacturing facility & machinery",
    wide: true,
  },
  {
    src: "/images/detail-materials.jpg",
    title: "Raw Material Preparation",
    caption: "Batch-prepared resin compounds & finish tiles",
    wide: false,
  },
  {
    src: "/images/detail-hinge.jpg",
    title: "Hardware & Hinge Seating",
    caption: "Machined metallic soft-close hinge fitment",
    wide: false,
  },
  {
    src: "/images/factory-quality.jpg",
    title: "Inspection Booth",
    caption: "Visual surface check under diffused linear light",
    wide: false,
  },
  {
    src: "/images/factory-packaging.jpg",
    title: "Packaging & Dispatch Zone",
    caption: "Organized master cartons ready for transit",
    wide: false,
  },
];

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing"
        title="Made With Precision. Built With Purpose."
        accentWord="Precision."
        description="With our own manufacturing facility and machinery in Morbi, Gujarat, Glint Innovation LLP focuses on disciplined in-house production from material preparation to final packaging."
        dark
      />

      {/* Video banner + unique 6-stage timeline (no duplicate MaterialsSection overlap) */}
      <ManufacturingSection />

      {/* Dedicated Factory Image Gallery */}
      <section className="border-t border-[#D9D9D5] bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
                Facility Gallery
              </span>
              <h2 className="mt-3 font-display-tight text-[clamp(2.2rem,4.6vw,3.9rem)] uppercase text-[#171717]">
                Inside Our Production.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={CATALOGUE_PDF_URL}
                download
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-[#F6F4EF] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717] transition-colors hover:border-[#171717]"
              >
                <Download className="h-3.5 w-3.5" />
                Catalogue PDF
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#E76F36]"
              >
                Enquire Now
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((item) => (
              <figure
                key={item.title}
                className={`group overflow-hidden rounded-[24px] border border-[#D9D9D5] bg-[#F6F4EF] ${
                  item.wide ? "md:col-span-2 lg:col-span-4" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    item.wide ? "aspect-[21/9] min-h-[220px]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes={item.wide ? "100vw" : "(max-width: 1024px) 50vw, 25vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
                  <span className="font-display text-sm font-extrabold uppercase text-[#171717]">
                    {item.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#5A5A56]">
                    {item.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
