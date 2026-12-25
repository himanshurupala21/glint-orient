"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({
  product,
  className = "",
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[#D9D9D5] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-[#171717]/30 hover:bg-[#171717] ${className}`}
    >
      {/* Image area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F4EF]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/88 px-3 py-1 backdrop-blur-sm transition-colors duration-500 group-hover:bg-[#171717]/85">
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#E76F36]">
            {product.index}
          </span>
          <span className="h-3 w-[1px] bg-[#D9D9D5] group-hover:bg-white/25" />
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#171717] group-hover:text-[#F6F4EF]">
            {product.shape === "custom" ? "Custom" : product.shape}
          </span>
        </div>
      </div>

      {/* Content area */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E76F36]">
            {product.category}
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[-0.025em] text-[#171717] transition-colors duration-500 group-hover:text-[#F6F4EF]">
            {product.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A56] transition-colors duration-500 group-hover:text-[#D9D9D5]/85">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#D9D9D5] pt-4 transition-colors duration-500 group-hover:border-white/15">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#5A5A56] transition-colors duration-500 group-hover:text-[#D6C2A4] truncate pr-3">
            {product.material}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717] transition-colors duration-500 group-hover:text-[#E76F36]">
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
