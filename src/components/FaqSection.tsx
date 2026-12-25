"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/data/faqs";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative bg-[#FFFFFF] py-24 lg:py-32 border-t border-[#D9D9D5]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
            09 · Frequently Asked Questions
          </span>
          <h2 className="mt-4 font-display-tight text-[clamp(2.4rem,4.8vw,4rem)] uppercase text-[#171717]">
            Clear Answers
            <br />
            For Buyers.
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#5A5A56]">
            Everything wholesalers, importers, builders, and private-label
            brands commonly ask before requesting samples or quotations.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#D9D9D5] border-y border-[#D9D9D5]">
          {faqs.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-[#E76F36]">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-bold tracking-[-0.015em] text-[#171717] transition-colors group-hover:text-[#E76F36]">
                      {faq.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#E76F36] bg-[#E76F36] text-white"
                        : "border-[#D9D9D5] text-[#171717] group-hover:border-[#171717]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-9 pr-4 text-sm sm:text-[15px] leading-relaxed text-[#5A5A56]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
