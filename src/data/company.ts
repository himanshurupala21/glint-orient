export interface CompanyProfile {
  name: string;
  legalName: string;
  tagline: string;
  shortDescription: string;
  email: string;
  phone: string;
  whatsapp: string;
  whatsappHref: string;
  address: {
    street: string;
    city: string;
    region: string;
    country: string;
    postalCode: string;
  };
  social: {
    linkedin: string;
    instagram: string;
  };
  businessHours: string;
  websiteUrl: string;
  /**
   * Optional path to a real GLB/GLTF 3D model in `/public/models/`.
   * Leave as `null` to display the interactive procedural 3D toilet seat cover assembly.
   * Example: "/models/toilet-seat-cover.glb"
   */
  heroModelUrl: string | null;
  showcaseModelUrl: string | null;
  /** Placeholder note shown subtly in B2B admin-editable data areas. */
  dataNotice: string;
}

export const company: CompanyProfile = {
  name: "GLINT ORIENT",
  legalName: "[INSERT LEGAL COMPANY NAME]",
  tagline: "PRECISION. COMFORT. QUALITY.",
  shortDescription:
    "Manufacturer of toilet seat covers, lids, accessories, and custom OEM sanitaryware solutions engineered for domestic and international B2B supply.",
  email: "sales@yourcompany.com",
  phone: "+00 000 000 0000",
  whatsapp: "+00 000 000 0000",
  whatsappHref: "https://wa.me/000000000000",
  address: {
    street: "[Industrial Area / Plot Number]",
    city: "[City]",
    region: "[State / Province]",
    country: "[Country]",
    postalCode: "[Postal Code]",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/your-company",
    instagram: "https://www.instagram.com/your-company",
  },
  businessHours: "Mon – Sat · [Business Hours & Time Zone]",
  websiteUrl: "https://www.yourcompany.com",
  heroModelUrl: null,
  showcaseModelUrl: null,
  dataNotice:
    "Editable placeholder details — update src/data/company.ts with verified company information before production launch.",
};
