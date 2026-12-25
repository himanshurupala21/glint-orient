import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ManufacturingSection from "@/components/ManufacturingSection";
import MaterialsSection from "@/components/MaterialsSection";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "Discover our six-stage toilet seat cover manufacturing workflow from material selection and mould preparation to inspection and export packaging.",
};

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing"
        title="Made With Precision. Built With Purpose."
        accentWord="Precision."
        description="Explore our structured production workflow connecting material preparation, tooling setup, controlled moulding, surface finishing, inspection, and dispatch packaging."
        dark
      />
      <ManufacturingSection />
      <MaterialsSection />
      <FinalCtaSection />
    </>
  );
}
