/** Client-side validation schemas for enquiry forms (Zod + react-hook-form). */
import { z } from "zod";
import { isValidIndianPhone } from "@/lib/phone";

const name = z
  .string()
  .trim()
  .min(2, "Please enter your name")
  .max(80, "Name is too long");

const phone = z
  .string()
  .trim()
  .min(1, "Please enter your phone number")
  .refine(isValidIndianPhone, "Enter a valid 10-digit Indian phone number");

/**
 * Quote and contact forms hand off to WhatsApp, which already shows APS the
 * sender's number, so a phone number there is optional (still validated if given).
 * The dealer form keeps it required.
 */
const optionalPhone = z
  .string()
  .trim()
  .refine((v) => v === "" || isValidIndianPhone(v), "Enter a valid 10-digit Indian phone number");

const optionalText = (max: number) => z.string().trim().max(max, `Maximum ${max} characters`).optional().or(z.literal(""));

export const quantityUnits = ["Rolls", "Boxes", "Cartons", "Pieces", "Metres", "Other"] as const;

export const quoteFormSchema = z.object({
  name,
  company: optionalText(100),
  phone: optionalPhone,
  product: z.string().trim().min(1, "Please choose a product"),
  quantity: z
    .string()
    .trim()
    .max(20, "Maximum 20 characters")
    .regex(/^$|^[0-9][0-9,.\s]*$/, "Enter a number, e.g. 100")
    .optional()
    .or(z.literal("")),
  quantityUnit: z.enum(quantityUnits).optional(),
  message: optionalText(600),
});
export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const businessTypes = ["Wholesaler", "Retailer", "Distributor", "Dealer", "Contractor", "Other"] as const;
export const divisionOptions = ["APS Enterprises", "APS Industries", "Both divisions"] as const;

export const dealerFormSchema = z.object({
  name,
  company: z.string().trim().min(2, "Please enter your company name").max(100),
  phone,
  email: z.string().trim().email("Enter a valid email address").max(120).optional().or(z.literal("")),
  city: z.string().trim().min(2, "Please enter your city").max(60),
  state: z.string().trim().min(2, "Please enter your state").max(60),
  division: z.enum(divisionOptions, { message: "Please choose a division" }),
  businessType: z.enum(businessTypes, { message: "Please choose a business type" }),
  message: optionalText(600),
});
export type DealerFormValues = z.infer<typeof dealerFormSchema>;

export const contactFormSchema = z.object({
  name,
  company: optionalText(100),
  phone: optionalPhone,
  division: z.enum(divisionOptions, { message: "Please choose a division" }),
  product: optionalText(100),
  message: z.string().trim().min(5, "Please enter a short message").max(800),
});
export type ContactFormValues = z.infer<typeof contactFormSchema>;
