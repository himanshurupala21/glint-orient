"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductCollectionSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: "prev" | "next") => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.78, 460);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="collection"
      className="relative bg-[#FFFFFF] py-24 lg:py-32 border-t border-[#D9D9D5]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
              01 · Product Collection
            </span>
            <h2 className="mt-4 font-display-tight text-[clamp(2.5rem,5.4vw,4.5rem)] uppercase text-[#171717]">
              Designed For
              <br />
              Every Space.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#5A5A56] sm:text-base">
              Discover thoughtfully manufactured toilet seat solutions built for
              performance, comfort and lasting quality.
            </p>
          </div>

          {/* Carousel controls + View all */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollBy("prev")}
              aria-label="Previous products"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D5] text-[#171717] transition-all duration-300 hover:border-[#171717] hover:bg-[#171717] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy("next")}
              aria-label="Next products"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D5] text-[#171717] transition-all duration-300 hover:border-[#171717] hover:bg-[#171717] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/products"
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F6F4EF] transition-colors hover:bg-[#E76F36]"
            >
              Full Catalogue
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Horizontal collection carousel */}
        <div
          ref={scrollerRef}
          className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-[84vw] sm:w-[400px] lg:w-[420px] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
