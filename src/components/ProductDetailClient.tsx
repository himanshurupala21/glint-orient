"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Download, Printer } from "lucide-react";
import type { Product } from "@/data/products";
import { company } from "@/data/company";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeColour, setActiveColour] = useState(0);

  const handleDownloadSpec = () => {
    const lines = [
      `${company.name} — PRODUCT SPECIFICATION SHEET`,
      `Status: Editable Placeholder (Verify with manufacturer prior to distribution)`,
      `------------------------------------------------------------`,
      `Product Name: ${product.name}`,
      `Category: ${product.category}`,
      `Product ID: ${product.id}`,
      `Shape: ${product.shape}`,
      ``,
      `OVERVIEW`,
      product.overview,
      ``,
      `DIMENSIONS (Editable)`,
      `- Length: ${product.dimensions.length}`,
      `- Width: ${product.dimensions.width}`,
      `- Hinge Spread: ${product.dimensions.hingeSpread}`,
      `- Thickness: ${product.dimensions.thickness}`,
      ``,
      `AVAILABLE MATERIALS`,
      ...product.availableMaterials.map((m) => `- ${m}`),
      ``,
      `AVAILABLE COLOURS`,
      ...product.colours.map((c) => `- ${c.name} (${c.hex})`),
      ``,
      `KEY FEATURES`,
      ...product.features.map((f) => `- ${f}`),
      ``,
      `TECHNICAL SPECIFICATIONS (Editable)`,
      ...product.specifications.map((s) => `- ${s.label}: ${s.value}`),
      ``,
      `APPLICATIONS`,
      product.applications.join(", "),
      ``,
      `CONTACT`,
      `${company.email} | ${company.phone} | ${company.websiteUrl}`,
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${product.slug}-specification-sheet.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="bg-[#FFFFFF] py-16 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Large editorial gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5] bg-[#F6F4EF]">
            <Image
              src={product.gallery[activeImage] ?? product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {product.gallery.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl border-2 transition-all ${
                  activeImage === idx
                    ? "border-[#E76F36]"
                    : "border-[#D9D9D5] opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Structured B2B product specification column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="border-b border-[#D9D9D5] pb-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E76F36]">
                {product.category}
              </span>
              <span className="font-mono text-[11px] text-[#5A5A56]">
                ID: {product.id.toUpperCase()}
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#171717]">
              {product.name}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A5A56]">
              {product.overview}
            </p>
          </div>

          {/* Available Colours */}
          <div>
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#171717]">
                Available Colours (Editable)
              </p>
              <span className="font-mono text-[11px] text-[#5A5A56]">
                {product.colours[activeColour]?.name}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colours.map((col, idx) => (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => setActiveColour(idx)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                    activeColour === idx
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-[#D9D9D5] bg-[#F6F4EF] text-[#171717] hover:border-[#171717]"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: col.hex }}
                  />
                  {col.name}
                </button>
              ))}
            </div>
          </div>

          {/* Available Materials */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#171717]">
              Available Materials
            </p>
            <ul className="mt-3 space-y-2">
              {product.availableMaterials.map((mat) => (
                <li
                  key={mat}
                  className="flex items-center gap-2.5 text-sm text-[#5A5A56]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E76F36]" />
                  {mat}
                </li>
              ))}
            </ul>
          </div>

          {/* Key Features */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#171717]">
              Key Features
            </p>
            <ul className="mt-3 space-y-2.5">
              {product.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-[#171717]"
                >
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#E76F36]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 pt-2 no-print">
            <Link
              href={`/quote?category=${product.categoryKey}`}
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#E76F36] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#d45d25]"
            >
              Request Quotation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadSpec}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-[#F6F4EF] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717] transition-colors hover:border-[#171717]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Spec Sheet
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9D9D5] bg-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5A56] transition-colors hover:border-[#171717] hover:text-[#171717]"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Spec View
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dimensions & Technical Specifications Table */}
      <div className="mx-auto mt-20 w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-[24px] border border-[#D9D9D5] bg-[#F6F4EF] p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E76F36]">
              Dimensions (Editable)
            </p>
            <dl className="mt-5 divide-y divide-[#D9D9D5]">
              <div className="flex items-center justify-between py-3.5 text-sm">
                <dt className="text-[#5A5A56]">Overall Length</dt>
                <dd className="font-mono text-xs text-[#171717]">
                  {product.dimensions.length}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5 text-sm">
                <dt className="text-[#5A5A56]">Overall Width</dt>
                <dd className="font-mono text-xs text-[#171717]">
                  {product.dimensions.width}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5 text-sm">
                <dt className="text-[#5A5A56]">Hinge Centre Spread</dt>
                <dd className="font-mono text-xs text-[#171717]">
                  {product.dimensions.hingeSpread}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5 text-sm">
                <dt className="text-[#5A5A56]">Profile Thickness</dt>
                <dd className="font-mono text-xs text-[#171717]">
                  {product.dimensions.thickness}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-[24px] border border-[#D9D9D5] bg-[#F6F4EF] p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E76F36]">
              Technical Specifications (Editable)
            </p>
            <dl className="mt-5 divide-y divide-[#D9D9D5]">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
                >
                  <dt className="text-[#5A5A56]">{spec.label}</dt>
                  <dd className="font-mono text-xs text-[#171717]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
