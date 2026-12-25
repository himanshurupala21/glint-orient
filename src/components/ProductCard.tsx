"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Send } from "lucide-react";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({
  product,
  className = "",
}: ProductCardProps) {
  const [selectedColour, setSelectedColour] = useState(0);

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#D9D9D5] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-[#171717]/35 hover:bg-[#171717] ${className}`}
    >
      {/* Image area with smooth cross-fade hover angle */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F6F4EF]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 33vw"
          className="object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
        />
        <Image
          src={product.hoverImage}
          alt={`${product.name} detail view`}
          fill
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 33vw"
          className="object-cover opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
        />

        {/* Top-left SKU identification badge */}
        <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 backdrop-blur-sm transition-colors duration-500 group-hover:bg-[#171717]/90">
          <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#E76F36]">
            {product.code}
          </span>
          <span className="h-3 w-[1px] bg-[#D9D9D5] group-hover:bg-white/25" />
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#171717] group-hover:text-[#F6F4EF]">
            {product.shape === "custom" ? "Custom" : product.shape}
          </span>
        </div>

        {/* Detail-view hint */}
        <span className="absolute bottom-3 right-3 rounded-full bg-[#171717]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F6F4EF] opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
          Detail View
        </span>
      </Link>

      {/* Content area */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E76F36]">
            {product.category}
          </p>
          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[-0.025em] text-[#171717] transition-colors duration-500 group-hover:text-[#F6F4EF]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A56] transition-colors duration-500 group-hover:text-[#D9D9D5]/85">
            {product.shortDescription}
          </p>

          {/* Interactive colour swatches */}
          <div className="mt-4 flex items-center gap-2">
            {product.colours.map((col, idx) => (
              <button
                key={col.name}
                type="button"
                title={col.name}
                aria-label={`Select ${col.name} finish preview`}
                onClick={() => setSelectedColour(idx)}
                className={`h-4 w-4 rounded-full border transition-transform ${
                  selectedColour === idx
                    ? "scale-125 border-[#E76F36] ring-2 ring-[#E76F36]/30"
                    : "border-black/20 group-hover:border-white/40"
                }`}
                style={{ backgroundColor: col.hex }}
              />
            ))}
            <span className="ml-1.5 font-mono text-[10px] text-[#5A5A56] transition-colors duration-500 group-hover:text-[#D6C2A4] truncate">
              {product.colours[selectedColour]?.name}
            </span>
          </div>
        </div>

        {/* Bottom dual action row: View Details + Quick Enquiry */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#D9D9D5] pt-4 transition-colors duration-500 group-hover:border-white/15">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717] transition-colors duration-500 group-hover:text-[#F6F4EF] hover:!text-[#E76F36]"
          >
            Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href={`/quote?category=${product.categoryKey}&product=${encodeURIComponent(
              `${product.name} (${product.code})`
            )}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4EF] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#171717] transition-all duration-300 group-hover:bg-[#E76F36] group-hover:text-white hover:!bg-[#d45d25]"
          >
            <Send className="h-3 w-3" />
            Quick Enquiry
          </Link>
        </div>
      </div>
    </article>
  );
}
