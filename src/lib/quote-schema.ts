import { z } from "zod";

export const quoteFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address."),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number."),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country."),
  productCategory: z
    .string()
    .trim()
    .min(1, "Please select a product category."),
  estimatedQuantity: z
    .string()
    .trim()
    .min(1, "Please indicate an estimated order quantity."),
  customizationRequirements: z.string().trim().max(1000).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share brief details about your enquiry (at least 10 characters).")
    .max(3000),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
