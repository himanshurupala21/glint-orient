import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Quality Assurance",
  description:
    "Explore Glint Innovation LLP's visual quality assurance stages: surface inspection, dimensional alignment, hinge review, product finishing, and packaging checks.",
};

const QA_STAGES = [
  {
    code: "QA-01",
    title: "Surface Inspection",
    desc: "Visual review of glossy and matte moulded surfaces under diffused linear lighting to check finish uniformity and edge smoothness.",
    image: "/images/factory-quality.jpg",
    alt: "Gloved specialist inspecting white toilet seat cover surface finish",
  },
  {
    code: "QA-02",
    title: "Dimensional Inspection",
    desc: "Checking overall lid-to-ring contour symmetry, edge seating, and hinge spread compatibility against reference specifications.",
    image: "/images/detail-materials.jpg",
    alt: "Material tile and raw polymer compound inspection",
  },
  {
    code: "QA-03",
    title: "Hinge Testing & Fit",
    desc: "Reviewing metallic hinge barrels, collars, mounting plates, and closing motion alignment prior to packing assembly.",
    image: "/images/detail-hinge.jpg",
    alt: "Macro detail of brushed stainless steel soft-close hinge",
  },
  {
    code: "QA-04",
    title: "Product Finishing",
    desc: "Checking perimeter bevel cleanliness, underside stability bumper placement, and accessory kit completeness.",
    image: "/images/product-oem.jpg",
    alt: "Complete toilet seat cover hardware and mounting kit inspection",
  },
  {
    code: "QA-05",
    title: "Packaging Inspection",
    desc: "Verifying protective inner wrapping, retail box labeling accuracy, master carton integrity, and pallet stacking readiness.",
    image: "/images/factory-packaging.jpg",
    alt: "Export cartons neatly palletized in dispatch zone",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality Assurance"
        title="Consistency At Every Inspection Gate."
        accentWord="Every Inspection"
        description="A practical, transparent visual inspection workflow supporting dependable finish, alignment, hardware fit, and export packaging on every order."
      />

      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          {QA_STAGES.map((item, idx) => (
            <div
              key={item.code}
              className="grid grid-cols-1 gap-8 rounded-[28px] border border-[#D9D9D5] bg-[#F6F4EF] p-5 sm:p-7 lg:grid-cols-12 lg:items-center"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[#D9D9D5] bg-white">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 px-2 sm:px-6 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 border border-[#D9D9D5]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#E76F36]" />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#171717]">
                    {item.code}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#171717]">
                  {item.title}
                </h2>
                <p className="mt-4 max-w-lg text-[15px] sm:text-base leading-relaxed text-[#5A5A56]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
