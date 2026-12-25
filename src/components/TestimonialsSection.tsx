"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/faqs";

/**
 * Renders only when verified client testimonials exist in src/data/faqs.ts.
 * Prevents placeholder or fabricated reviews from ever appearing on the live site.
 */
export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  if (!testimonials.length) {
    return null;
  }

  const current = testimonials[index];
  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section className="relative bg-[#F6F4EF] py-24 lg:py-32 border-t border-[#D9D9D5]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
              Client Perspectives
            </span>
            <h2 className="mt-4 font-display-tight text-[clamp(2.4rem,5vw,4.2rem)] uppercase text-[#171717]">
              Trust Built Through
              <br />
              Quality.
            </h2>
          </div>

          {testimonials.length > 1 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D5] bg-white text-[#171717] transition-all hover:border-[#171717] hover:bg-[#171717] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D5] bg-white text-[#171717] transition-all hover:border-[#171717] hover:bg-[#171717] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-12 rounded-[28px] border border-[#D9D9D5] bg-white p-8 sm:p-12 lg:p-16">
          <Quote className="h-8 w-8 text-[#E76F36]" />
          <div className="mt-8 min-h-[140px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <blockquote className="max-w-4xl font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold leading-snug tracking-[-0.02em] text-[#171717]">
                  “{current.quote}”
                </blockquote>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.12em]">
                  <span className="font-semibold text-[#171717]">
                    {current.clientName}
                  </span>
                  <span className="text-[#D9D9D5]">/</span>
                  <span className="text-[#5A5A56]">{current.companyName}</span>
                  <span className="text-[#D9D9D5]">/</span>
                  <span className="text-[#E76F36]">{current.country}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
