"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, ShieldCheck, Truck } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    title: "Consistent Product Quality",
    description:
      "Structured manufacturing workflows focused on repeatable moulding contours, clean surface finishes, and dependable hinge alignment.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Custom Manufacturing Solutions",
    description:
      "Flexible product customization covering pan-matched profiles, surface finishes, colour direction, and packaging artwork.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Reliable Production Capability",
    description:
      "Organized batch scheduling, tooling readiness, and transparent order coordination tailored to buyer timelines.",
    icon: Layers,
  },
  {
    number: "04",
    title: "B2B Supply Support",
    description:
      "Dedicated communication for wholesalers, distributors, builders, retail chains, and international importers from sample to dispatch.",
    icon: Truck,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative bg-[#FFFFFF] py-24 lg:py-32 border-t border-[#D9D9D5]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
              06 · Why Partner With Us
            </span>
            <h2 className="mt-4 font-display-tight text-[clamp(2.4rem,5.2vw,4.4rem)] uppercase text-[#171717]">
              Quality You Can Build
              <br />
              Your Business On.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5A5A56]">
            Zero inflated claims. Clear B2B capability built around product
            consistency, customization readiness, and reliable export support.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-[24px] border border-[#D9D9D5] bg-[#F6F4EF] p-7 transition-all duration-400 hover:-translate-y-1 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F6F4EF]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#E76F36]">
                    {pillar.number}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors group-hover:border-[#E76F36] group-hover:bg-[#E76F36] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-12">
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-[-0.02em] leading-tight">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5A56] transition-colors group-hover:text-[#D9D9D5]/80">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
