"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { company } from "@/data/company";
import { manufacturingStages } from "@/data/faqs";

export default function ManufacturingSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const scrollTrack = (dir: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === "next" ? 440 : -440,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="manufacturing"
      className="relative bg-[#F6F4EF] py-24 lg:py-32 border-t border-[#D9D9D5]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
              05 · Manufacturing Process
            </span>
            <h2 className="mt-4 font-display-tight text-[clamp(2.5rem,5.4vw,4.6rem)] uppercase text-[#171717]">
              Made With Precision.
              <br />
              Built With Purpose.
            </h2>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll manufacturing stages left"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D5] bg-white text-[#171717] transition-all hover:border-[#171717] hover:bg-[#171717] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll manufacturing stages right"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D5] bg-white text-[#171717] transition-all hover:border-[#171717] hover:bg-[#171717] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Optional full-width factory video banner (activates once company.manufacturingVideoUrl is set) */}
        {company.manufacturingVideoUrl ? (
          <div className="mt-12 relative aspect-[21/9] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5] bg-[#171717]">
            <video
              src={company.manufacturingVideoUrl}
              controls
              playsInline
              poster="/images/factory-moulding.jpg"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="mt-12 relative aspect-[21/9] min-h-[220px] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5] bg-[#171717]">
            <Image
              src="/images/factory-moulding.jpg"
              alt="Clean modern manufacturing press hall"
              fill
              sizes="100vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-[#F6F4EF]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E76F36]">
                  Morbi, Gujarat Facility
                </p>
                <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight">
                  Dedicated Toilet Seat Production Workflow
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#171717]/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-sm">
                <Play className="h-3 w-3 text-[#E76F36]" />
                06 Connected Stages
              </span>
            </div>
          </div>
        )}

        {/* Connected progress bar (desktop) */}
        <div className="mt-10 hidden lg:block">
          <div className="relative h-[2px] w-full bg-[#D9D9D5]">
            <div
              className="absolute top-0 left-0 h-full bg-[#E76F36] transition-all duration-150"
              style={{ width: `${Math.max(16, progress * 100)}%` }}
            />
          </div>
        </div>

        {/* Desktop horizontal connected stage timeline */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="mt-10 hidden lg:flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 no-scrollbar"
        >
          {manufacturingStages.map((stage, idx) => (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="flex w-[410px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-[#D9D9D5] bg-white"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE8DF]">
                {stage.videoUrl ? (
                  <video
                    src={stage.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="410px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                )}
                <span className="absolute top-4 left-4 rounded-full bg-[#171717] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.12em] text-[#E76F36]">
                  {stage.step}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#171717]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A56]">
                  {stage.summary}
                </p>
                <p className="mt-auto pt-4 text-xs leading-relaxed text-[#5A5A56]/85 border-t border-[#D9D9D5]/70">
                  {stage.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile / Tablet vertical editorial timeline */}
        <div className="mt-10 space-y-6 lg:hidden relative before:absolute before:left-[18px] before:top-4 before:bottom-4 before:w-[1px] before:bg-[#D9D9D5]">
          {manufacturingStages.map((stage, idx) => (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="relative pl-12"
            >
              <span className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] font-mono text-[11px] font-bold text-[#E76F36]">
                {stage.step}
              </span>
              <div className="overflow-hidden rounded-[22px] border border-[#D9D9D5] bg-white">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="92vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-extrabold uppercase text-[#171717]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5A5A56]">{stage.summary}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
