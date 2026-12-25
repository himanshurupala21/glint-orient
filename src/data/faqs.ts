export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "What types of toilet seat covers do you manufacture?",
    answer:
      "Glint Innovation LLP manufactures a complete range across Standard Oval, Premium Slim D-Series, Soft Close Precision, Heavy Duty Commercial, Designer Matte, and Custom OEM toilet seat cover categories.",
  },
  {
    id: "faq-2",
    question: "What materials and surface finishes are available?",
    answer:
      "Material grades, surface finishes (gloss or matte), and colour directions are matched to your target product tier and order specification. Contact our team with your product brief to receive current material options and finish samples.",
  },
  {
    id: "faq-3",
    question: "Do you provide OEM manufacturing?",
    answer:
      "Yes. We collaborate directly with sanitaryware brands, importers, and wholesalers on OEM development. Share your ceramic pan reference, CAD or PDF drawing, hinge preference, and estimated quantity through our quotation form to start.",
  },
  {
    id: "faq-4",
    question: "Can I request customized designs, colours, or hinges?",
    answer:
      "Custom silhouettes, shade matching, hinge mechanisms, quick-release options, and hardware finishes can be coordinated based on project scope and order volume. Feasibility and timelines are confirmed after technical review.",
  },
  {
    id: "faq-5",
    question: "Do you supply bulk wholesale quantities?",
    answer:
      "Yes. Our manufacturing and packing workflow supports wholesalers, distributors, retail chains, builders, and project contractors. Share your target categories and estimated quantity so we can confirm scheduling and packing options.",
  },
  {
    id: "faq-6",
    question: "Do you offer private-label manufacturing?",
    answer:
      "We support private-label enquiries covering custom branding, printed retail cartons, instruction inserts, and barcode labeling. Include your packaging requirements when submitting an enquiry.",
  },
  {
    id: "faq-7",
    question: "How can I request a product catalogue?",
    answer:
      "Request the latest product catalogue and specification sheets directly via our Request a Quote or Contact pages, email us at glintinnovationllp@gmail.com, or message our team on WhatsApp at +91 99131 26256.",
  },
  {
    id: "faq-8",
    question: "How can international buyers contact your company?",
    answer:
      "International importers, exporters, and brand buyers can submit enquiries through the online quote form specifying country, category, quantity, and any drawing attachments, or reach our Morbi, Gujarat team directly via email or WhatsApp.",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  companyName: string;
  country: string;
}

/**
 * Only add verified, real customer testimonials here.
 * When empty, the Testimonials section stays cleanly hidden from visitors.
 */
export const testimonials: Testimonial[] = [];

export interface ManufacturingStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
  videoUrl?: string;
}

export const manufacturingStages: ManufacturingStage[] = [
  {
    step: "01",
    title: "Material Selection",
    summary: "Incoming resin compounds and hardware staged against each production order.",
    detail: "Organized raw material batching and visual check prior to tooling setup.",
    image: "/images/detail-materials.jpg",
    alt: "White and stone polymer resin granules beside a smooth moulded sample tile",
  },
  {
    step: "02",
    title: "Mould Preparation",
    summary: "Tooling alignment, cavity inspection, and thermal conditioning before every run.",
    detail: "Prepared mould surfaces help maintain crisp perimeter bevels and lid symmetry.",
    image: "/images/factory-moulding.jpg",
    alt: "Modern industrial moulding press hall in clean architectural layout",
  },
  {
    step: "03",
    title: "Component Forming",
    summary: "Controlled forming of toilet seat lids, rings, and matched mounting sub-assemblies.",
    detail: "Coordinated parts preparation covering lids, ergonomic rings, hinges, and bumpers.",
    image: "/images/product-oem.jpg",
    alt: "Exploded toilet seat cover components arranged neatly on off-white studio surface",
  },
  {
    step: "04",
    title: "Finishing & Hardware Pairing",
    summary: "Edge smoothing, surface refinement, and precision metallic hinge fitting.",
    detail: "Tight fit review aligning soft-close barrels, collars, and mounting plates.",
    image: "/images/detail-hinge.jpg",
    alt: "Macro detail of brushed stainless steel soft-close hinge fitted to white seat edge",
  },
  {
    step: "05",
    title: "Quality Inspection",
    summary: "Surface finish, dimensional alignment, and hinge movement review.",
    detail: "Inspected under bright linear light bars prior to packing approval.",
    image: "/images/factory-quality.jpg",
    alt: "Quality specialist inspecting a glossy white toilet seat cover finish under linear light",
  },
  {
    step: "06",
    title: "Packaging & Dispatch",
    summary: "Protective individual packing and export-ready master carton stacking.",
    detail: "Structured palletizing for domestic transport and international container loading.",
    image: "/images/factory-packaging.jpg",
    alt: "Neatly stacked unbranded export cartons arranged on pallets in dispatch zone",
  },
];
