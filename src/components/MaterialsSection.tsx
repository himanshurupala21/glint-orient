"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const MATERIAL_FEATURES = [
  {
    number: "01",
    title: "Premium Materials",
    summary:
      "Raw material grades selected to match product category, finish expectations, and buyer market requirements.",
    placeholderNote:
      "[Editable — Insert confirmed material options once verified; no unverified chemical or certification claims.]",
    image: "/images/detail-materials.jpg",
    alt: "Raw thermoset resin granules and polished material sample tile",
  },
  {
    number: "02",
    title: "Precision Moulding",
    summary:
      "Controlled tooling setup and clean edge formation engineered for consistent silhouettes and balanced lid fit.",
    placeholderNote:
      "[Editable — Add confirmed moulding methods and finish standards used in production.]",
    image: "/images/factory-moulding.jpg",
    alt: "Precision steel moulding press hall",
  },
  {
    number: "03",
    title: "Durable Construction",
    summary:
      "Structural geometry, hinge seating, and stability bumpers aligned for dependable everyday performance.",
    placeholderNote:
      "[Editable — Replace with verified structural specifications and hinge hardware details only.]",
    image: "/images/detail-hinge.jpg",
    alt: "Macro detail of brushed stainless steel soft-close hinge",
  },
  {
    number: "04",
    title: "Quality Control",
    summary:
      "Dedicated surface finish checks, alignment review, and packaging verification before dispatch.",
    placeholderNote:
      "[Editable — Document actual inspection checkpoints implemented on your floor.]",
    image: "/images/factory-quality.jpg",
    alt: "Quality inspection technician checking glossy surface finish",
  },
];

export default function MaterialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = MATERIAL_FEATURES[activeIndex];

  return (
    <section className="relative bg-[#F6F4EF] py-24 lg:py-32 border-t border-[#D9D9D5]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
            03 · Materials & Technology
          </span>
          <h2 className="mt-4 font-display-tight text-[clamp(2.5rem,5.6vw,4.8rem)] uppercase text-[#171717]">
            The Materials
            <br />
            Behind The Quality.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: 4 Interactive Editorial Feature Blocks */}
          <div className="lg:col-span-6 divide-y divide-[#D9D9D5] border-y border-[#D9D9D5]">
            {MATERIAL_FEATURES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={item.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`group flex w-full flex-col py-7 text-left transition-colors ${
                    isActive ? "bg-transparent" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.14em] pt-1.5 transition-colors ${
                        isActive ? "text-[#E76F36]" : "text-[#5A5A56]"
                      }`}
                    >
                      {item.number}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.025em] text-[#171717]">
                          {item.title}
                        </h3>
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 ${
                            isActive
                              ? "bg-[#E76F36] scale-100"
                              : "bg-[#D9D9D5] scale-75"
                          }`}
                        />
                      </div>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5A5A56]">
                        {item.summary}
                      </p>
                      {isActive && (
                        <p className="mt-3 border-l-2 border-[#E76F36] pl-3 font-mono text-[11px] leading-relaxed text-[#5A5A56]">
                          {item.placeholderNote}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Sticky macro photography showcase */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] border border-[#D9D9D5] bg-white">
              {MATERIAL_FEATURES.map((item, idx) => (
                <Image
                  key={item.number}
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                />
              ))}

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-[#171717]/82 px-5 py-3.5 text-[#F6F4EF] backdrop-blur-md">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E76F36]">
                    Focus {active.number}
                  </span>
                  <p className="font-display text-sm font-bold uppercase tracking-wide">
                    {active.title}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
                  Studio Macro
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
