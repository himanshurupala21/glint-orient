"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Download, FileText, Printer } from "lucide-react";
import { CATALOGUE_PDF_URL, type Product } from "@/data/products";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeColour, setActiveColour] = useState(0);

  const items = product.galleryItems.length
    ? product.galleryItems
    : product.gallery.map((src, i) => ({ src, label: `View ${i + 1}` }));

  const hasConfirmedDimensions =
    product.dimensions && product.dimensions.length > 0;

  return (
    <section className="bg-[#FFFFFF] py-16 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Product Gallery with View Labels */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#D9D9D5] bg-[#F6F4EF]">
            <Image
              src={items[activeImage]?.src ?? product.image}
              alt={`${product.name} — ${items[activeImage]?.label ?? "View"}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <span className="absolute top-4 left-4 rounded-full bg-[#171717]/82 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#F6F4EF] backdrop-blur-sm">
              {items[activeImage]?.label}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {items.map((item, idx) => (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`group relative overflow-hidden rounded-2xl border-2 text-left transition-all ${
                  activeImage === idx
                    ? "border-[#E76F36]"
                    : "border-[#D9D9D5] opacity-75 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[4/3] w-full bg-[#F6F4EF]">
                  <Image
                    src={item.src}
                    alt={`${product.name} ${item.label}`}
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
                <span className="block bg-white px-2.5 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.08em] text-[#171717] truncate">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Structured B2B Product Specification Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="border-b border-[#D9D9D5] pb-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E76F36]">
                {product.category}
              </span>
              <span className="rounded-full bg-[#171717] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#F6F4EF]">
                {product.code}
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#171717]">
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
                Available Colours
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

          {/* Material Information */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#171717]">
              Material Information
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

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-2 no-print">
            <Link
              href={`/quote?category=${product.categoryKey}&product=${encodeURIComponent(
                `${product.name} (${product.code})`
              )}`}
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#E76F36] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#d45d25]"
            >
              Request Quotation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={product.specPdfUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#F6F4EF] transition-colors hover:bg-[#E76F36]"
              >
                <Download className="h-3.5 w-3.5" />
                Spec Sheet PDF
              </a>
              <a
                href={CATALOGUE_PDF_URL}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-[#F6F4EF] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717] transition-colors hover:border-[#171717]"
              >
                <FileText className="h-3.5 w-3.5" />
                Full Catalogue PDF
              </a>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D9D9D5] bg-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#5A5A56] transition-colors hover:border-[#171717] hover:text-[#171717]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Page
            </button>
          </div>
        </div>
      </div>

      {/* Confirmed Specifications — unconfirmed Dimensions/MOQ/Packaging stay cleanly hidden */}
      <div className="mx-auto mt-20 w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          className={`grid grid-cols-1 gap-8 ${
            hasConfirmedDimensions || product.moq || product.packaging
              ? "lg:grid-cols-2"
              : "lg:grid-cols-1"
          }`}
        >
          <div className="rounded-[24px] border border-[#D9D9D5] bg-[#F6F4EF] p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E76F36]">
              Confirmed Specifications
            </p>
            <dl className="mt-5 divide-y divide-[#D9D9D5]">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
                >
                  <dt className="text-[#5A5A56]">{spec.label}</dt>
                  <dd className="font-mono text-xs font-medium text-[#171717]">
                    {spec.value}
                  </dd>
                </div>
              ))}
              {product.packaging && (
                <div className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm">
                  <dt className="text-[#5A5A56]">Packaging</dt>
                  <dd className="font-mono text-xs font-medium text-[#171717]">
                    {product.packaging}
                  </dd>
                </div>
              )}
              {product.moq && (
                <div className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm">
                  <dt className="text-[#5A5A56]">Minimum Order Quantity</dt>
                  <dd className="font-mono text-xs font-medium text-[#171717]">
                    {product.moq}
                  </dd>
                </div>
              )}
            </dl>
            {!hasConfirmedDimensions && !product.moq && !product.packaging && (
              <p className="mt-6 border-t border-[#D9D9D5] pt-4 text-xs leading-relaxed text-[#5A5A56]">
                Exact dimensions, packaging configuration, and MOQ are confirmed
                against your pan reference and order quantity during formal
                quotation.
              </p>
            )}
          </div>

          {hasConfirmedDimensions && (
            <div className="rounded-[24px] border border-[#D9D9D5] bg-[#F6F4EF] p-7 sm:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E76F36]">
                Dimensions
              </p>
              <dl className="mt-5 divide-y divide-[#D9D9D5]">
                {product.dimensions?.map((dim) => (
                  <div
                    key={dim.label}
                    className="flex items-center justify-between py-3.5 text-sm"
                  >
                    <dt className="text-[#5A5A56]">{dim.label}</dt>
                    <dd className="font-mono text-xs font-medium text-[#171717]">
                      {dim.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
