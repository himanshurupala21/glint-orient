import { z } from "zod";

export const ALLOWED_DRAWING_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/acad",
  "application/x-autocad",
  "application/dxf",
  "model/step",
  "application/octet-stream",
];

export const ALLOWED_DRAWING_EXTENSIONS = [
  ".pdf",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".dwg",
  ".dxf",
  ".step",
  ".stp",
  ".igs",
];

export const MAX_DRAWING_BYTES = 10 * 1024 * 1024; // 10 MB

export const quoteFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  companyName: z.string().trim().min(2, "Please enter your company name."),
  email: z.string().trim().email("Please enter a valid business email address."),
  phone: z.string().trim().min(6, "Please enter a valid phone or WhatsApp number."),
  country: z.string().trim().min(2, "Please enter your country."),
  productCategory: z.string().trim().min(1, "Please select a product category."),
  estimatedQuantity: z
    .string()
    .trim()
    .min(1, "Please indicate an estimated order quantity."),
  materialPreference: z.string().trim().max(120).optional(),
  colourPreference: z.string().trim().max(120).optional(),
  hingeRequirement: z.string().trim().max(160).optional(),
  oemRequirements: z.string().trim().max(500).optional(),
  packagingRequirements: z.string().trim().max(300).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share brief details about your enquiry (at least 10 characters).")
    .max(3000),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
