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
  /** Note shown subtly in the Contact info sidebar. */
  dataNotice: string;
}

export const company: CompanyProfile = {
  name: "GLINT INNOVATION",
  legalName: "GLINT INNOVATION LLP",
  tagline: "PREMIUM TOILET SEAT SOLUTIONS",
  shortDescription:
    "Manufacturer of premium toilet seat covers, lids, accessories, and custom OEM sanitaryware solutions engineered in Morbi, Gujarat for domestic and international B2B supply.",
  email: "glintinnovationllp@gmail.com",
  phone: "+91 99131 26256",
  whatsapp: "+91 99131 26256",
  whatsappHref: "https://wa.me/919913126256",
  address: {
    street: "Survey No. 708P2, Near Aarko Ceramic, At. Ghuntu",
    city: "Morbi",
    region: "Gujarat",
    country: "India",
    postalCode: "363 642",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/glint-innovation-llp",
    instagram: "https://www.instagram.com/glintinnovationllp",
  },
  businessHours: "Mon – Sat · IST (Confirm exact timings)",
  websiteUrl: "https://glint-orient.vercel.app",
  heroModelUrl: null,
  showcaseModelUrl: null,
  dataNotice:
    "Verified company details sourced from the official Glint Innovation LLP letterhead. Update social profile links and business hours in src/data/company.ts if needed.",
};
