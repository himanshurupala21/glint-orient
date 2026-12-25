"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  productCategories,
  products,
  type ProductCategoryKey,
} from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category") as ProductCategoryKey | null;

  const [selected, setSelected] = useState<ProductCategoryKey | "all">(
    initialParam && productCategories.some((c) => c.key === initialParam)
      ? initialParam
      : "all"
  );

  const filtered = useMemo(() => {
    if (selected === "all") return products;
    return products.filter((p) => p.categoryKey === selected);
  }, [selected]);

  return (
    <section className="bg-[#FFFFFF] py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Category filters */}
        <div className="flex flex-wrap items-center gap-2.5 pb-12 border-b border-[#D9D9D5]">
          {productCategories.map((cat) => {
            const active = selected === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelected(cat.key)}
                className={`rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-all ${
                  active
                    ? "bg-[#171717] text-[#F6F4EF]"
                    : "border border-[#D9D9D5] bg-[#F6F4EF] text-[#171717] hover:border-[#171717]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5A56]">
            {filtered.length} {filtered.length === 1 ? "Series" : "Series"}
          </span>
        </div>

        {/* Product grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Placeholder editing notice */}
        <div className="mt-16 rounded-2xl border border-[#D9D9D5] bg-[#F6F4EF] p-5 text-center font-mono text-[11px] text-[#5A5A56]">
          All product categories, materials, dimensions, and specs are editable
          placeholders managed centrally in{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-[#171717]">
            src/data/products.ts
          </code>
          .
        </div>
      </div>
    </section>
  );
}
