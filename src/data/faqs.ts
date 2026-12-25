export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Editable FAQ entries.
 * Answers avoid inventing certifications, capacities, or unverified policies.
 */
export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "What types of toilet seat covers do you manufacture?",
    answer:
      "We offer a structured portfolio covering Standard Toilet Seat Covers, Premium Slim Covers, Soft Close Toilet Seats, Heavy Duty Commercial Seats, Designer Matte Editions, and Custom OEM Products. Update this answer with your exact confirmed SKU range.",
  },
  {
    id: "faq-2",
    question: "What materials are available?",
    answer:
      "Material selection can be aligned with product category, budget, and target market requirements. [Insert confirmed material options here once verified with the manufacturing team.]",
  },
  {
    id: "faq-3",
    question: "Do you provide OEM manufacturing?",
    answer:
      "Yes — our website and enquiry workflow are structured for OEM manufacturing partnerships. Share your technical drawing, ceramic pan reference, hinge preference, and estimated order quantity via the Request a Quote page to begin a discussion.",
  },
  {
    id: "faq-4",
    question: "Can I request customized designs?",
    answer:
      "Custom shapes, surface finishes, colour directions, hinge pairings, and packaging specifications can be discussed based on project scope and order volume. Final feasibility and tooling requirements are confirmed after reviewing your brief.",
  },
  {
    id: "faq-5",
    question: "Do you supply bulk quantities?",
    answer:
      "We support B2B wholesale supply for wholesalers, distributors, retail chains, and contractors. Please submit your target product categories and estimated quantity so our team can confirm lead times and minimum order quantities.",
  },
  {
    id: "faq-6",
    question: "Do you offer private-label manufacturing?",
    answer:
      "Private-label enquiries covering custom branding, printed retail cartons, instruction inserts, and barcode labeling can be reviewed during quotation. Share your packaging artwork or requirements with our team.",
  },
  {
    id: "faq-7",
    question: "How can I request a product catalogue?",
    answer:
      "You can request the latest product catalogue and editable specification sheets directly through our Contact Us or Request a Quote pages, or reach our sales team by email or WhatsApp.",
  },
  {
    id: "faq-8",
    question: "How can international buyers contact your company?",
    answer:
      "International importers, exporters, and brand buyers can submit an enquiry through our online quote form specifying their country, product category, and destination requirements, or contact our team directly via email or WhatsApp listed in the footer.",
  },
];

export interface PlaceholderTestimonial {
  id: string;
  quote: string;
  clientName: string;
  companyName: string;
  country: string;
  isPlaceholder: boolean;
}

/**
 * Clearly marked placeholder testimonials — NEVER fabricate real customer reviews.
 * Replace entries with verified customer feedback before going live.
 */
export const testimonials: PlaceholderTestimonial[] = [
  {
    id: "test-1",
    quote:
      "[PLACEHOLDER TESTIMONIAL — Replace with verified client feedback describing product finish quality, moulding consistency, and packaging reliability.]",
    clientName: "[Client Name]",
    companyName: "[Wholesaler / Distributor Name]",
    country: "[Country]",
    isPlaceholder: true,
  },
  {
    id: "test-2",
    quote:
      "[PLACEHOLDER TESTIMONIAL — Replace with verified feedback from an OEM or private-label partner regarding communication, sampling, and delivery coordination.]",
    clientName: "[Client Name]",
    companyName: "[Sanitaryware Brand Name]",
    country: "[Country]",
    isPlaceholder: true,
  },
  {
    id: "test-3",
    quote:
      "[PLACEHOLDER TESTIMONIAL — Replace with verified feedback from a builder, contractor, or retail chain buyer.]",
    clientName: "[Client Name]",
    companyName: "[Company Name]",
    country: "[Country]",
    isPlaceholder: true,
  },
];

export interface ManufacturingStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
}

export const manufacturingStages: ManufacturingStage[] = [
  {
    step: "01",
    title: "Material Selection",
    summary: "Incoming resin and hardware components prepared to product specification.",
    detail:
      "[Editable — Describe only confirmed raw material selection and incoming inspection procedures performed in-house.]",
    image: "/images/detail-materials.jpg",
  },
  {
    step: "02",
    title: "Mould Preparation",
    summary: "Precision tooling setup calibrated for clean surface contours and edge alignment.",
    detail:
      "[Editable — Detail mould preparation, cavity maintenance, and temperature setup as actually executed.]",
    image: "/images/factory-moulding.jpg",
  },
  {
    step: "03",
    title: "Manufacturing & Moulding",
    summary: "Controlled forming of toilet seat lids and ergonomic rings.",
    detail:
      "[Editable — Insert confirmed moulding process description without unverified capacity figures.]",
    image: "/images/factory-moulding.jpg",
  },
  {
    step: "04",
    title: "Finishing",
    summary: "Edge trimming, surface smoothing, and hinge hardware pairing.",
    detail:
      "[Editable — Describe confirmed deburring, polishing, and assembly steps used on your production lines.]",
    image: "/images/detail-hinge.jpg",
  },
  {
    step: "05",
    title: "Quality Inspection",
    summary: "Visual finish checks, fit verification, and component assembly review.",
    detail:
      "[Editable — Add only verified inspection checkpoints and standards actually implemented.]",
    image: "/images/factory-quality.jpg",
  },
  {
    step: "06",
    title: "Packaging & Dispatch",
    summary: "Protective individual packing and export-ready master carton preparation.",
    detail:
      "[Editable — Note confirmed domestic/export packing formats and dispatch coordination.]",
    image: "/images/factory-packaging.jpg",
  },
];
