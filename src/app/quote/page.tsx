import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Submit a B2B quotation enquiry to Glint Innovation LLP for bulk toilet seat cover supply, wholesale distribution, or OEM private-label manufacturing.",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; product?: string }>;
}) {
  const { category, product } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="Start Your B2B Quotation."
        accentWord="Quotation."
        description="Share your product selection, quantity, material and colour preferences, hinge requirements, or drawing files so our Morbi manufacturing team can respond accurately."
        dark
      />

      <section className="bg-[#F6F4EF] py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-8 lg:px-12">
          <QuoteForm
            defaultCategory={category ?? ""}
            defaultProduct={product ?? ""}
          />
        </div>
      </section>
    </>
  );
}
