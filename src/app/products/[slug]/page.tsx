import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ProductDetailClient from "@/components/ProductDetailClient";
import ProductCard from "@/components/ProductCard";
import FinalCtaSection from "@/components/FinalCtaSection";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(slug, 3);

  return (
    <>
      <PageHero
        eyebrow={`${product.index} · ${product.category}`}
        title={product.name}
        description={product.shortDescription}
        backHref="/products"
        backLabel="Back to Collection"
      />

      <ProductDetailClient product={product} />

      {/* Related Products */}
      <section className="border-t border-[#D9D9D5] bg-[#F6F4EF] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E76F36]">
            Related Series
          </span>
          <h2 className="mt-3 font-display-tight text-[clamp(2rem,4vw,3.4rem)] uppercase text-[#171717]">
            Explore More Categories.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
