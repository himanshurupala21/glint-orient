import React, { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProductCatalogClient from "@/components/ProductCatalogClient";
import FinalCtaSection from "@/components/FinalCtaSection";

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
