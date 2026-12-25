import React from "react";
import Hero from "@/components/Hero";
import ProductCollectionSection from "@/components/ProductCollectionSection";
import BrandStatementSection from "@/components/BrandStatementSection";
import MaterialsSection from "@/components/MaterialsSection";
import Product3DViewer from "@/components/Product3DViewer";
import ManufacturingSection from "@/components/ManufacturingSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import OemSection from "@/components/OemSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import FinalCtaSection from "@/components/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductCollectionSection />
      <BrandStatementSection />
      <MaterialsSection />
      <Product3DViewer />
      <ManufacturingSection />
      <WhyChooseUsSection />
      <OemSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
