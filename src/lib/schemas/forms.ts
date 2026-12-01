/**
 * Client-side validation schemas for enquiry forms (Zod + react-hook-form).
 * Error messages are keys of `ui.errors` (e.g. "nameRequired"); the form
 * components translate them with `errorText()`, so one schema serves every language.
 */
import { z } from "zod";
import { isValidIndianPhone } from "@/lib/phone";

const name = z.string().trim().min(2, "nameRequired").max(80, "nameTooLong");

const phone = z.string().trim().min(1, "phoneRequired").refine(isValidIndianPhone, "phoneInvalid");

/**
 * Quote and contact forms hand off to WhatsApp, which already shows APS the
 * sender's number, so a phone number there is optional (still validated if given).
 * The dealer form keeps it required.
 */
const optionalPhone = z
  .string()
  .trim()
  .refine((v) => v === "" || isValidIndianPhone(v), "phoneInvalid");

const optionalText = (max: number) =>
  z.string().trim().max(max, `tooLong:${max}`).optional().or(z.literal(""));

export const quantityUnits = ["Rolls", "Boxes", "Cartons", "Pieces", "Metres", "Other"] as const;

export const quoteFormSchema = z.object({
  name,
  company: optionalText(100),
  phone: optionalPhone,
  product: z.string().trim().min(1, "productRequired"),
  quantity: z
    .string()
    .trim()
    .max(20, "tooLong:20")
    .regex(/^$|^[0-9][0-9,.\s]*$/, "quantityInvalid")
    .optional()
    .or(z.literal("")),
  quantityUnit: z.enum(quantityUnits).optional(),
  message: optionalText(600),
});
export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const businessTypes = [
  "Wholesaler",
  "Retailer",
  "Distributor",
  "Dealer",
  "Contractor",
  "Other",
] as const;
export const divisionOptions = ["APS Enterprises", "APS Industries", "Both divisions"] as const;

export const dealerFormSchema = z.object({
  name,
  company: z.string().trim().min(2, "companyRequired").max(100, "tooLong:100"),
  phone,
  email: z
    .string()
    .trim()
    .email("emailInvalid")
    .max(120, "tooLong:120")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2, "cityRequired").max(60, "tooLong:60"),
  state: z.string().trim().min(2, "stateRequired").max(60, "tooLong:60"),
  division: z.enum(divisionOptions, { message: "divisionRequired" }),
  businessType: z.enum(businessTypes, { message: "businessTypeRequired" }),
  message: optionalText(600),
});
export type DealerFormValues = z.infer<typeof dealerFormSchema>;

export const contactFormSchema = z.object({
  name,
  company: optionalText(100),
  phone: optionalPhone,
  division: z.enum(divisionOptions, { message: "divisionRequired" }),
  product: optionalText(100),
  message: z.string().trim().min(5, "messageRequired").max(800, "tooLong:800"),
});
export type ContactFormValues = z.infer<typeof contactFormSchema>;
