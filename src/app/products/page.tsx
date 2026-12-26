import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Download } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProductCatalogClient from "@/components/ProductCatalogClient";
import FinalCtaSection from "@/components/FinalCtaSection";
import { CATALOGUE_PDF_URL } from "@/data/products";

export const metadata: Metadata = {
  title: "Product Collection",
  description:
    "Explore standard, premium slim D-shape, soft-close, heavy-duty commercial, designer matte, and custom OEM toilet seat covers.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Catalogue"
        title="Designed For Every Space."
        accentWord="Every Space."
        description="Browse our complete category architecture spanning everyday standard covers, slim architectural silhouettes, soft-close systems, heavy-duty commercial seats, and bespoke OEM production."
      />
      <div className="border-b border-[#D9D9D5] bg-[#FFFFFF]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5A56]">
            Glint Innovation LLP · Official B2B Catalogue (9 Pages, PDF)
          </p>
          <a
            href={CATALOGUE_PDF_URL}
            download
            className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#F6F4EF] transition-colors hover:bg-[#E76F36]"
          >
            <Download className="h-3.5 w-3.5" />
            Download Catalogue PDF
          </a>
        </div>
      </div>
      <Suspense
        fallback={
          <div className="bg-white py-24 text-center font-mono text-xs uppercase tracking-widest text-[#5A5A56]">
            Loading collection…
          </div>
        }
      >
        <ProductCatalogClient />
      </Suspense>
      <FinalCtaSection />
    </>
  );
}
