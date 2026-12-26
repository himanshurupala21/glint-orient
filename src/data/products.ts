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

export interface ProductGalleryItem {
  src: string;
  label: string;
}

export interface Product {
  id: string;
  code: string;
  slug: string;
  index: string;
  name: string;
  category: string;
  categoryKey: ProductCategoryKey;
  material: string;
  shortDescription: string;
  overview: string;
  image: string;
  hoverImage: string;
  gallery: string[];
  galleryItems: ProductGalleryItem[];
  shape: "oval" | "d-shape" | "round" | "custom";
  availableMaterials: string[];
  /** Only populate once exact verified measurements are confirmed. */
  dimensions?: ProductSpec[];
  /** Only populate once confirmed MOQ is provided. */
  moq?: string;
  /** Only populate once confirmed packaging standard is provided. */
  packaging?: string;
  colours: ProductColour[];
  features: string[];
  specifications: ProductSpec[];
  applications: string[];
  finishVariant: "gloss-white" | "soft-white" | "matte-charcoal" | "warm-stone";
  specPdfUrl: string;
}

export const CATALOGUE_PDF_URL =
  "/catalogues/glint-innovation-product-catalogue.pdf";

export const productCategories: { key: ProductCategoryKey | "all"; label: string }[] = [
  { key: "all", label: "All Products" },
  { key: "standard", label: "Standard Covers" },
  { key: "premium", label: "Premium Covers" },
  { key: "soft-close", label: "Soft Close Seats" },
  { key: "heavy-duty", label: "Heavy Duty Seats" },
  { key: "designer", label: "Designer Covers" },
  { key: "oem", label: "Custom OEM" },
];

export const products: Product[] = [
  {
    id: "gi-std-01",
    code: "GI-STD-01",
    slug: "standard-toilet-seat-cover",
    index: "01",
    name: "Standard Oval Series",
    category: "Standard Toilet Seat Covers",
    categoryKey: "standard",
    material: "Configured per order specification",
    shortDescription:
      "Balanced everyday oval profile engineered for reliable installation and consistent B2B wholesale supply.",
    overview:
      "A versatile toilet seat cover series developed for residential projects, sanitaryware wholesalers, and retail chains seeking clean geometry and straightforward utility. Resin selection, hinge pairing, and packing format are finalized to match buyer requirements.",
    image: "/images/product-standard.jpg",
    hoverImage: "/images/detail-materials.jpg",
    gallery: [
      "/images/product-standard.jpg",
      "/images/detail-materials.jpg",
      "/images/detail-hinge.jpg",
      "/images/factory-packaging.jpg",
    ],
    galleryItems: [
      { src: "/images/product-standard.jpg", label: "Front / 3/4 View" },
      { src: "/images/detail-materials.jpg", label: "Material Detail" },
      { src: "/images/detail-hinge.jpg", label: "Hinge Close-Up" },
      { src: "/images/factory-packaging.jpg", label: "Export Packing" },
    ],
    shape: "oval",
    availableMaterials: [
      "Standard moulded polymer options",
      "Custom grade selection on enquiry",
    ],
    colours: [
      { name: "Pure White", hex: "#F7F7F5" },
      { name: "Warm Ivory", hex: "#EAE4D8" },
      { name: "Custom Match", hex: "#D6C2A4" },
    ],
    features: [
      "Clean universal oval silhouette suited to everyday ceramic pans",
      "Smooth moulded surface finish designed for easy cleaning",
      "Configurable top-fix or bottom-fix hinge hardware options",
      "Available in bulk export cartons or individual retail boxes",
    ],
    specifications: [
      { label: "Product Code", value: "GI-STD-01" },
      { label: "Profile Shape", value: "Universal Oval" },
      { label: "Hinge System", value: "Standard or Soft-Close" },
      { label: "Fixing Type", value: "Top-Fix / Bottom-Fix" },
      { label: "Surface Finish", value: "Gloss / Matte" },
    ],
    applications: ["Residential Housing", "Wholesale Distribution", "Retail Chains"],
    finishVariant: "gloss-white",
    specPdfUrl: "/catalogues/specs/GI-STD-01.pdf",
  },
  {
    id: "gi-prm-02",
    code: "GI-PRM-02",
    slug: "premium-toilet-seat-cover",
    index: "02",
    name: "Premium Slim D-Series",
    category: "Premium Toilet Seat Covers",
    categoryKey: "premium",
    material: "Configured per order specification",
    shortDescription:
      "Architectural slim-edge D-shape cover with crisp bevelled geometry and brushed metallic hinge hardware.",
    overview:
      "Crafted for contemporary bathroom collections where tight proportion, clean lid overhang, and tactile surface quality set the product apart. Prepared for sanitaryware brands, design showrooms, and private-label collections.",
    image: "/images/product-premium.jpg",
    hoverImage: "/images/detail-hinge.jpg",
    gallery: [
      "/images/product-premium.jpg",
      "/images/detail-hinge.jpg",
      "/images/product-soft-close.jpg",
      "/images/factory-quality.jpg",
    ],
    galleryItems: [
      { src: "/images/product-premium.jpg", label: "Side / 3/4 View" },
      { src: "/images/detail-hinge.jpg", label: "Hinge Close-Up" },
      { src: "/images/product-soft-close.jpg", label: "Open Profile" },
      { src: "/images/factory-quality.jpg", label: "Finish Inspection" },
    ],
    shape: "d-shape",
    availableMaterials: [
      "Premium smooth-finish resin options",
      "Finish specifications confirmed at quotation",
    ],
    colours: [
      { name: "Studio White", hex: "#FFFFFF" },
      { name: "Warm Sand", hex: "#D6C2A4" },
      { name: "Matte Charcoal", hex: "#1F1F1E" },
    ],
    features: [
      "Slim D-shape lid silhouette with precision bevelled perimeter",
      "Flush-fitting ergonomic seat ring contour",
      "Brushed metallic hinge cap finishes available on request",
      "Ready for private-label pad printing, inserts, and retail boxes",
    ],
    specifications: [
      { label: "Product Code", value: "GI-PRM-02" },
      { label: "Profile Shape", value: "Slim D-Shape" },
      { label: "Hinge System", value: "Soft-Close / Quick-Release Option" },
      { label: "Hardware Finish", value: "Brushed Steel / Chrome / Matte Black" },
      { label: "Lid Overhang", value: "Wrap-Over / Flush" },
    ],
    applications: ["Boutique Retail", "Hospitality Projects", "Private-Label Brands"],
    finishVariant: "gloss-white",
    specPdfUrl: "/catalogues/specs/GI-PRM-02.pdf",
  },
  {
    id: "gi-sfc-03",
    code: "GI-SFC-03",
    slug: "soft-close-toilet-seat",
    index: "03",
    name: "Soft Close Precision Series",
    category: "Soft Close Toilet Seats",
    categoryKey: "soft-close",
    material: "Configured per order specification",
    shortDescription:
      "Quiet, controlled lowering action integrated seamlessly inside a refined ergonomic seat assembly.",
    overview:
      "Engineered around calm everyday comfort, pairing damped closing hinges with smooth seat-ring contours. Damper characteristics, quick-release options, and ceramic compatibility are tailored to buyer project briefs.",
    image: "/images/product-soft-close.jpg",
    hoverImage: "/images/detail-hinge.jpg",
    gallery: [
      "/images/product-soft-close.jpg",
      "/images/detail-hinge.jpg",
      "/images/product-oem.jpg",
      "/images/factory-quality.jpg",
    ],
    galleryItems: [
      { src: "/images/product-soft-close.jpg", label: "Open Angle" },
      { src: "/images/detail-hinge.jpg", label: "Hinge Close-Up" },
      { src: "/images/product-oem.jpg", label: "Hardware Kit" },
      { src: "/images/factory-quality.jpg", label: "Surface Check" },
    ],
    shape: "oval",
    availableMaterials: [
      "Moulded seat body matched to tier",
      "Precision metallic & damped hinge assembly",
    ],
    colours: [
      { name: "Gloss White", hex: "#FAF9F6" },
      { name: "Alpine Soft White", hex: "#EFECE6" },
      { name: "Custom Match", hex: "#D9D9D5" },
    ],
    features: [
      "Integrated controlled-closing hinge motion for lid and ring",
      "Optional quick-release mechanism for simplified cleaning access",
      "Contoured ergonomic seat ring with underside stability bumpers",
      "Adaptable fixing layouts for broad ceramic compatibility",
    ],
    specifications: [
      { label: "Product Code", value: "GI-SFC-03" },
      { label: "Closing Mechanism", value: "Damped Soft-Close" },
      { label: "Release Option", value: "One-Button / Two-Button" },
      { label: "Fixing System", value: "Top-Fix / Bottom-Fix" },
      { label: "Supply Scope", value: "Bulk Wholesale & OEM" },
    ],
    applications: ["Residential Projects", "Hotels & Apartments", "Sanitaryware Brands"],
    finishVariant: "gloss-white",
    specPdfUrl: "/catalogues/specs/GI-SFC-03.pdf",
  },
  {
    id: "gi-hvy-04",
    code: "GI-HVY-04",
    slug: "heavy-duty-toilet-seat",
    index: "04",
    name: "Heavy Duty Commercial Series",
    category: "Heavy Duty Toilet Seats",
    categoryKey: "heavy-duty",
    material: "Reinforced commercial option",
    shortDescription:
      "Thick-section structural profile and solid hinge bar architecture built for demanding commercial environments.",
    overview:
      "Created for builders, contractors, and institutional distributors requiring reinforced seat geometry and firm mounting stability. Exact structural specifications and hardware grades are supplied upon quotation review.",
    image: "/images/product-heavy-duty.jpg",
    hoverImage: "/images/factory-quality.jpg",
    gallery: [
      "/images/product-heavy-duty.jpg",
      "/images/detail-hinge.jpg",
      "/images/factory-moulding.jpg",
      "/images/factory-quality.jpg",
    ],
    galleryItems: [
      { src: "/images/product-heavy-duty.jpg", label: "Front / Angle" },
      { src: "/images/detail-hinge.jpg", label: "Hinge Close-Up" },
      { src: "/images/factory-moulding.jpg", label: "Moulding Line" },
      { src: "/images/factory-quality.jpg", label: "Inspection" },
    ],
    shape: "oval",
    availableMaterials: [
      "Reinforced polymer grade options",
      "Heavy-duty metallic hinge bar hardware",
    ],
    colours: [
      { name: "Commercial White", hex: "#F4F3EF" },
      { name: "Soft Grey", hex: "#D0CFCB" },
      { name: "Matte Charcoal", hex: "#1F1F1E" },
    ],
    features: [
      "Reinforced seat ring section suited to high-traffic washrooms",
      "Solid metallic hinge bar paired with multi-point stability bumpers",
      "Available in open-front or closed-front configurations",
      "Organized bulk contractor packing and palletized dispatch",
    ],
    specifications: [
      { label: "Product Code", value: "GI-HVY-04" },
      { label: "Duty Category", value: "Commercial / Project Grade" },
      { label: "Seat Configuration", value: "Open-Front / Closed-Front" },
      { label: "Hinge Hardware", value: "Reinforced Metallic Bar" },
      { label: "Stability Pads", value: "Multi-Point Bumpers" },
    ],
    applications: ["Builders & Contractors", "Commercial Offices", "Public Facilities"],
    finishVariant: "soft-white",
    specPdfUrl: "/catalogues/specs/GI-HVY-04.pdf",
  },
  {
    id: "gi-des-05",
    code: "GI-DES-05",
    slug: "designer-toilet-seat-cover",
    index: "05",
    name: "Designer Matte Edition",
    category: "Designer Toilet Seat Covers",
    categoryKey: "designer",
    material: "Architectural matte finish option",
    shortDescription:
      "Sculptural minimalist silhouettes and refined matte colourways developed for flagship bathroom collections.",
    overview:
      "A design-forward category exploring architectural matte finishes, neutral stone palettes, and razor-clean edge geometry. Colour directions and surface textures are coordinated directly with brand buyers and interior specifiers.",
    image: "/images/product-designer.jpg",
    hoverImage: "/images/cta-dark-seat.jpg",
    gallery: [
      "/images/product-designer.jpg",
      "/images/cta-dark-seat.jpg",
      "/images/detail-hinge.jpg",
      "/images/detail-materials.jpg",
    ],
    galleryItems: [
      { src: "/images/product-designer.jpg", label: "Top / 3/4 View" },
      { src: "/images/cta-dark-seat.jpg", label: "Side Silhouette" },
      { src: "/images/detail-hinge.jpg", label: "Hinge Close-Up" },
      { src: "/images/detail-materials.jpg", label: "Material Detail" },
    ],
    shape: "d-shape",
    availableMaterials: [
      "Matte-surface moulded options",
      "Custom colour & texture matching on enquiry",
    ],
    colours: [
      { name: "Matte Charcoal", hex: "#1B1B1B" },
      { name: "Muted Beige", hex: "#D6C2A4" },
      { name: "Pure Matte White", hex: "#F6F4EF" },
    ],
    features: [
      "Contemporary matte surface aesthetic for modern interiors",
      "Minimalist silhouette with low-profile rear hinge geometry",
      "Colour-coordinated hinge cap options on request",
      "Curated for design showrooms and flagship sanitaryware lines",
    ],
    specifications: [
      { label: "Product Code", value: "GI-DES-05" },
      { label: "Surface Aesthetic", value: "Architectural Matte" },
      { label: "Profile Shape", value: "Minimal D-Shape / Custom" },
      { label: "Hinge Finish", value: "Satin Dark / Brushed / Matched" },
      { label: "Colour Matching", value: "Custom Shade Coordination" },
    ],
    applications: ["Design Showrooms", "Luxury Residences", "Boutique Hospitality"],
    finishVariant: "matte-charcoal",
    specPdfUrl: "/catalogues/specs/GI-DES-05.pdf",
  },
  {
    id: "gi-oem-06",
    code: "GI-OEM-06",
    slug: "custom-oem-toilet-seat-products",
    index: "06",
    name: "Custom OEM & Private Label",
    category: "Custom OEM Products",
    categoryKey: "oem",
    material: "Buyer-specified material options",
    shortDescription:
      "Bespoke tooling, ceramic shape matching, hardware pairing, and branded packaging built for B2B partners.",
    overview:
      "Partner directly with Glint Innovation LLP in Morbi to develop custom toilet seat covers, matching lids, or private-label ranges tailored to your ceramic silhouettes, brand guidelines, and export packaging standards.",
    image: "/images/product-oem.jpg",
    hoverImage: "/images/factory-moulding.jpg",
    gallery: [
      "/images/product-oem.jpg",
      "/images/factory-moulding.jpg",
      "/images/detail-hinge.jpg",
      "/images/factory-packaging.jpg",
    ],
    galleryItems: [
      { src: "/images/product-oem.jpg", label: "Exploded Kit" },
      { src: "/images/factory-moulding.jpg", label: "Production Line" },
      { src: "/images/detail-hinge.jpg", label: "Hinge Close-Up" },
      { src: "/images/factory-packaging.jpg", label: "Export Packing" },
    ],
    shape: "custom",
    availableMaterials: [
      "Material grades aligned to project target",
      "Custom hinge, bumper & mounting kits",
    ],
    colours: [
      { name: "Studio White", hex: "#FFFFFF" },
      { name: "Signal Orange", hex: "#E76F36" },
      { name: "Neutral Stone", hex: "#D6C2A4" },
    ],
    features: [
      "Custom profile development matched to your ceramic pans",
      "Tailored selection of hinges, bumpers, and fastener kits",
      "Private-label logo placement, inserts, and carton artwork",
      "Coordinated master carton and export palletization support",
    ],
    specifications: [
      { label: "Product Code", value: "GI-OEM-06" },
      { label: "Development Scope", value: "Private Label / Custom Tooling" },
      { label: "Input Accepted", value: "CAD / PDF Drawing / Sample" },
      { label: "Branding Options", value: "Lid Print / Label / Retail Box" },
      { label: "Dispatch Scope", value: "Domestic & International Export" },
    ],
    applications: ["OEM Brands", "International Importers", "Regional Distributors"],
    finishVariant: "gloss-white",
    specPdfUrl: "/catalogues/specs/GI-OEM-06.pdf",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string, count = 3): Product[] {
  return products.filter((p) => p.slug !== currentSlug).slice(0, count);
}
