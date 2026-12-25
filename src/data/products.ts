export type ProductCategoryKey =
  | "standard"
  | "premium"
  | "soft-close"
  | "heavy-duty"
  | "designer"
  | "oem";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductColour {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: string;
  categoryKey: ProductCategoryKey;
  material: string;
  shortDescription: string;
  overview: string;
  image: string;
  gallery: string[];
  shape: "oval" | "d-shape" | "round" | "custom";
  availableMaterials: string[];
  dimensions: {
    length: string;
    width: string;
    hingeSpread: string;
    thickness: string;
  };
  colours: ProductColour[];
  features: string[];
  specifications: ProductSpec[];
  applications: string[];
  finishVariant: "gloss-white" | "soft-white" | "matte-charcoal" | "warm-stone";
}

export const productCategories: { key: ProductCategoryKey | "all"; label: string }[] = [
  { key: "all", label: "All Products" },
  { key: "standard", label: "Standard Covers" },
  { key: "premium", label: "Premium Covers" },
  { key: "soft-close", label: "Soft Close Seats" },
  { key: "heavy-duty", label: "Heavy Duty Seats" },
  { key: "designer", label: "Designer Covers" },
  { key: "oem", label: "Custom OEM" },
];

/**
 * Editable product catalogue.
 * All dimensions, materials, colours, and technical specifications are clearly marked
 * as editable placeholders until verified company product sheets are supplied.
 */
export const products: Product[] = [
  {
    id: "go-std-01",
    slug: "standard-toilet-seat-cover",
    index: "01",
    name: "Standard Oval Series",
    category: "Standard Toilet Seat Covers",
    categoryKey: "standard",
    material: "[Material Option — Editable]",
    shortDescription:
      "Balanced everyday profile engineered for straightforward installation and consistent B2B wholesale supply.",
    overview:
      "A versatile toilet seat cover category designed to serve residential developments, sanitaryware wholesalers, and retail chains seeking clean geometry and dependable everyday utility. Dimensions, resin grade, and hinge style can be configured per project order.",
    image: "/images/product-standard.jpg",
    gallery: [
      "/images/product-standard.jpg",
      "/images/detail-materials.jpg",
      "/images/detail-hinge.jpg",
    ],
    shape: "oval",
    availableMaterials: [
      "[Material Option A — e.g. Confirm actual resin]",
      "[Material Option B — Editable]",
    ],
    dimensions: {
      length: "[Length mm — Editable]",
      width: "[Width mm — Editable]",
      hingeSpread: "[Hinge Centre Distance mm — Editable]",
      thickness: "[Lid / Ring Thickness mm — Editable]",
    },
    colours: [
      { name: "Pure White", hex: "#F7F7F5" },
      { name: "Warm Ivory (Placeholder)", hex: "#EAE4D8" },
      { name: "Custom Match", hex: "#D9D9D5" },
    ],
    features: [
      "Clean, universal oval silhouette suitable for standard pans",
      "Smooth easy-to-wipe moulded surface finish",
      "Configurable top-fix or bottom-fix hinge hardware options",
      "Available for bulk wholesale packing or retail box presentation",
    ],
    specifications: [
      { label: "Profile Shape", value: "Universal Oval (Editable)" },
      { label: "Hinge System", value: "[Standard / Optional Soft-Close]" },
      { label: "Fixing Type", value: "[Top-Fix / Bottom-Fix — Confirm]" },
      { label: "Surface Finish", value: "[Gloss / Matte — Editable]" },
      { label: "Packing Format", value: "[Individual Box / Bulk Export Carton]" },
      { label: "MOQ", value: "[Confirm Minimum Order Quantity]" },
    ],
    applications: ["Residential Housing", "Wholesale Distribution", "Retail Chains"],
    finishVariant: "gloss-white",
  },
  {
    id: "go-prm-02",
    slug: "premium-toilet-seat-cover",
    index: "02",
    name: "Premium Slim D-Series",
    category: "Premium Toilet Seat Covers",
    categoryKey: "premium",
    material: "[Material Option — Editable]",
    shortDescription:
      "Architectural slim-edge D-shape cover with refined bevels and brushed metallic hinge hardware.",
    overview:
      "Designed for contemporary bathroom collections where proportion, crisp lid alignment, and tactile finish matter. The low-profile silhouette pairs effortlessly with minimalist ceramics for distributors and private-label sanitaryware brands.",
    image: "/images/product-premium.jpg",
    gallery: [
      "/images/product-premium.jpg",
      "/images/detail-hinge.jpg",
      "/images/product-soft-close.jpg",
    ],
    shape: "d-shape",
    availableMaterials: [
      "[Material Option A — Editable]",
      "[Surface Finish Option — Editable]",
    ],
    dimensions: {
      length: "[Length mm — Editable]",
      width: "[Width mm — Editable]",
      hingeSpread: "[Hinge Centre Distance mm — Editable]",
      thickness: "[Slim Profile mm — Editable]",
    },
    colours: [
      { name: "Studio White", hex: "#FFFFFF" },
      { name: "Warm Sand (Editable)", hex: "#D6C2A4" },
      { name: "Matte Charcoal (Editable)", hex: "#1F1F1E" },
    ],
    features: [
      "Slim architectural lid geometry with precision bevelled perimeter",
      "Flush-fitting ergonomic seat ring contour",
      "Brushed metallic hinge cover caps (finish options editable)",
      "Prepared for private-label branding and custom insert cards",
    ],
    specifications: [
      { label: "Profile Shape", value: "Slim D-Shape (Editable)" },
      { label: "Hinge System", value: "[Soft-Close / Quick-Release — Confirm]" },
      { label: "Hardware Finish", value: "[Brushed Steel / Chrome / Matte Black]" },
      { label: "Lid Overhang", value: "[Wrap-Over / Flush — Editable]" },
      { label: "Branding Option", value: "[Custom Pad Print / Emboss / Carton]" },
      { label: "MOQ", value: "[Confirm Minimum Order Quantity]" },
    ],
    applications: ["Boutique Retail", "Hospitality Projects", "Private-Label Brands"],
    finishVariant: "gloss-white",
  },
  {
    id: "go-sfc-03",
    slug: "soft-close-toilet-seat",
    index: "03",
    name: "Soft Close Precision Series",
    category: "Soft Close Toilet Seats",
    categoryKey: "soft-close",
    material: "[Material Option — Editable]",
    shortDescription:
      "Controlled silent-lowering mechanism integrated cleanly into a refined ergonomic seat assembly.",
    overview:
      "Engineered around quiet everyday comfort, this category focuses on damped closing action for both the lid and seat ring. Hinge damper specifications, release mechanisms, and pan compatibility are tailored to buyer requirements.",
    image: "/images/product-soft-close.jpg",
    gallery: [
      "/images/product-soft-close.jpg",
      "/images/detail-hinge.jpg",
      "/images/product-oem.jpg",
    ],
    shape: "oval",
    availableMaterials: [
      "[Seat Body Material — Editable]",
      "[Damper Housing Material — Editable]",
    ],
    dimensions: {
      length: "[Length mm — Editable]",
      width: "[Width mm — Editable]",
      hingeSpread: "[Adjustable Range mm — Editable]",
      thickness: "[Ring Profile mm — Editable]",
    },
    colours: [
      { name: "Gloss White", hex: "#FAF9F6" },
      { name: "Alpine Soft White", hex: "#EFECE6" },
    ],
    features: [
      "Integrated controlled-closing hinge concept for lid and ring",
      "Optional quick-release detachment for easier cleaning access",
      "Smoothly contoured seating surface with stability bumpers",
      "Adaptable hinge spread to suit multiple ceramic silhouettes",
    ],
    specifications: [
      { label: "Closing Mechanism", value: "[Controlled Soft-Close Damper]" },
      { label: "Release Option", value: "[One-Button / Two-Button — Editable]" },
      { label: "Cycle Verification", value: "[Insert Verified Test Spec Only]" },
      { label: "Fixing System", value: "[Top-Fix / Bottom-Fix — Confirm]" },
      { label: "Packing Format", value: "[Single Box with Mounting Kit]" },
      { label: "MOQ", value: "[Confirm Minimum Order Quantity]" },
    ],
    applications: ["Residential Projects", "Hotels & Apartments", "Sanitaryware Brands"],
    finishVariant: "gloss-white",
  },
  {
    id: "go-hvy-04",
    slug: "heavy-duty-toilet-seat",
    index: "04",
    name: "Heavy Duty Commercial Series",
    category: "Heavy Duty Toilet Seats",
    categoryKey: "heavy-duty",
    material: "[Reinforced Material Option — Editable]",
    shortDescription:
      "Thick-section structural profile and solid hinge bar architecture designed for high-traffic environments.",
    overview:
      "Built for commercial builders, contractors, and institutional distributors requiring reinforced seat geometry and dependable mounting stability. Actual load specifications and material formulations should be inserted once verified.",
    image: "/images/product-heavy-duty.jpg",
    gallery: [
      "/images/product-heavy-duty.jpg",
      "/images/detail-hinge.jpg",
      "/images/factory-quality.jpg",
    ],
    shape: "oval",
    availableMaterials: [
      "[Reinforced Resin Option — Editable]",
      "[Heavy-Duty Hinge Hardware — Editable]",
    ],
    dimensions: {
      length: "[Length mm — Editable]",
      width: "[Width mm — Editable]",
      hingeSpread: "[Hinge Centre Distance mm — Editable]",
      thickness: "[Reinforced Section mm — Editable]",
    },
    colours: [
      { name: "Commercial White", hex: "#F4F3EF" },
      { name: "Soft Grey (Editable)", hex: "#D0CFCB" },
    ],
    features: [
      "Reinforced seat ring section designed for commercial installations",
      "Solid metallic hinge bar and multi-point bumper layout",
      "Available in closed-front or project-specific configurations",
      "Bulk contractor packing and palletized dispatch options",
    ],
    specifications: [
      { label: "Duty Category", value: "Commercial / Project Grade (Editable)" },
      { label: "Hinge Bar", value: "[Confirm Material & Finish]" },
      { label: "Load Rating", value: "[Insert Verified Rating Only]" },
      { label: "Seat Configuration", value: "[Closed-Front / Open-Front — Editable]" },
      { label: "Bumper Count", value: "[4 / 6 Bumpers — Confirm]" },
      { label: "MOQ", value: "[Confirm Minimum Order Quantity]" },
    ],
    applications: ["Builders & Contractors", "Commercial Offices", "Public Facilities"],
    finishVariant: "soft-white",
  },
  {
    id: "go-des-05",
    slug: "designer-toilet-seat-cover",
    index: "05",
    name: "Designer Matte Edition",
    category: "Designer Toilet Seat Covers",
    categoryKey: "designer",
    material: "[Surface Finish Material — Editable]",
    shortDescription:
      "Sculptural minimalist forms and contemporary matte colourways crafted for flagship sanitaryware collections.",
    overview:
      "A refined design-led product category exploring matte finishes, subtle tonal palettes, and ultra-clean edge transitions. Colour matching and surface textures can be developed in coordination with brand buyers and interior architects.",
    image: "/images/product-designer.jpg",
    gallery: [
      "/images/product-designer.jpg",
      "/images/product-premium.jpg",
      "/images/detail-materials.jpg",
    ],
    shape: "d-shape",
    availableMaterials: [
      "[Base Material Option — Editable]",
      "[Matte / Textured Surface Option — Editable]",
    ],
    dimensions: {
      length: "[Length mm — Editable]",
      width: "[Width mm — Editable]",
      hingeSpread: "[Hinge Centre Distance mm — Editable]",
      thickness: "[Ultra-Slim mm — Editable]",
    },
    colours: [
      { name: "Matte Charcoal", hex: "#1B1B1B" },
      { name: "Muted Beige (Editable)", hex: "#D6C2A4" },
      { name: "Pure Matte White", hex: "#F6F4EF" },
    ],
    features: [
      "Contemporary matte surface aesthetic for modern interiors",
      "Minimalist silhouette with concealed-look rear hinge geometry",
      "Colour-coordinated hinge cap options on request",
      "Curated for design showrooms and flagship bathroom lines",
    ],
    specifications: [
      { label: "Aesthetic Finish", value: "Matte Architectural (Editable)" },
      { label: "Colour Matching", value: "[RAL / Pantone Sample Process — Confirm]" },
      { label: "Profile Shape", value: "Minimal D-Shape / Custom" },
      { label: "Hinge Finish", value: "[Satin Dark / Brushed / Matched]" },
      { label: "Packaging", value: "[Premium Branded Box Option]" },
      { label: "MOQ", value: "[Confirm Colour-Run MOQ]" },
    ],
    applications: ["Design Showrooms", "Luxury Residences", "Boutique Hospitality"],
    finishVariant: "matte-charcoal",
  },
  {
    id: "go-oem-06",
    slug: "custom-oem-toilet-seat-products",
    index: "06",
    name: "Custom OEM & Private Label",
    category: "Custom OEM Products",
    categoryKey: "oem",
    material: "[Buyer-Specified — Editable]",
    shortDescription:
      "Tailored tooling, shape matching, hinge selection, and custom packaging developed for B2B manufacturing partners.",
    overview:
      "Work directly with our manufacturing team to develop bespoke toilet seat covers, matching lids, or private-label collections aligned with your ceramic range, brand identity, and regional distribution requirements.",
    image: "/images/product-oem.jpg",
    gallery: [
      "/images/product-oem.jpg",
      "/images/factory-moulding.jpg",
      "/images/factory-packaging.jpg",
    ],
    shape: "custom",
    availableMaterials: [
      "[Buyer-Specified Resin Options — Confirm]",
      "[Custom Hardware & Bumper Kit — Confirm]",
    ],
    dimensions: {
      length: "[Per CAD / Ceramic Sample]",
      width: "[Per CAD / Ceramic Sample]",
      hingeSpread: "[Custom Adjustable / Fixed]",
      thickness: "[Per Product Design]",
    },
    colours: [
      { name: "Standard White", hex: "#FFFFFF" },
      { name: "Custom Brand Colour", hex: "#E76F36" },
      { name: "Neutral Stone", hex: "#D6C2A4" },
    ],
    features: [
      "Enquiry support for custom shapes matched to ceramic pans",
      "Selection of hinge assemblies, bumpers, and mounting kits",
      "Private-label logo placement and custom retail carton artwork",
      "Export-ready master carton and palletization coordination",
    ],
    specifications: [
      { label: "Development Scope", value: "[ODM Adaptation / Custom Moulding]" },
      { label: "Input Required", value: "[Technical Drawing / Physical Sample]" },
      { label: "Branding Options", value: "[Lid Print / Label / Retail Box]" },
      { label: "Tooling Lead Time", value: "[Confirm Upon Enquiry]" },
      { label: "Production MOQ", value: "[Confirm Per SKU]" },
      { label: "Export Terms", value: "[FOB / CIF / EXW — Confirm]" },
    ],
    applications: ["OEM Brands", "International Importers", "Regional Distributors"],
    finishVariant: "gloss-white",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string, count = 3): Product[] {
  return products.filter((p) => p.slug !== currentSlug).slice(0, count);
}
