/**
 * WhatsApp click-to-chat helpers (no WhatsApp Business API).
 *
 * Messages are plain text built from validated, sanitised form values and
 * URL-encoded with encodeURIComponent. Nothing is sent or stored by the
 * website; the visitor sends the message from their own WhatsApp.
 */
import { contactConfig } from "@/config/contact";
import { formatIndianPhone, normaliseIndianPhone } from "@/lib/phone";

/** WhatsApp text is fine up to several thousand chars; keep URLs well under 2k. */
const MAX_MESSAGE_LENGTH = 1500;

/** Trim, collapse spaces, strip control characters (keeps newlines out of single-line fields). */
export function cleanLine(value: string | undefined | null): string {
  return (value ?? "")
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028\u2029\u202A-\u202E\u2066-\u2069]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Like cleanLine but preserves single line breaks (for message fields). */
export function cleanMultiline(value: string | undefined | null): string {
  return (value ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map(cleanLine)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function buildWhatsAppUrl(message: string, number: string = contactConfig.whatsapp.number): string {
  const text = message.length > MAX_MESSAGE_LENGTH ? `${message.slice(0, MAX_MESSAGE_LENGTH - 1)}…` : message;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function line(label: string, value?: string | null): string | null {
  const v = cleanLine(value);
  return v ? `${label}: ${v}` : null;
}

function phoneLine(value: string): string | null {
  const n = normaliseIndianPhone(value);
  return line("Phone", n ? formatIndianPhone(n) : value);
}

function compose(parts: (string | null | undefined | false)[]): string {
  return parts.filter((p): p is string => typeof p === "string").join("\n").replace(/\n{3,}/g, "\n\n");
}

export interface QuoteInput {
  name: string;
  company?: string;
  phone: string;
  product: string;
  quantity?: string;
  quantityUnit?: string;
  message?: string;
}

export function buildQuoteMessage(input: QuoteInput): string {
  const product = cleanLine(input.product) || "General enquiry";
  const qty = cleanLine(input.quantity);
  const unit = cleanLine(input.quantityUnit);
  const msg = cleanMultiline(input.message);
  return compose([
    "Hello APS,",
    "",
    product === "General enquiry"
      ? "I would like to make a product enquiry."
      : "I am interested in the following product:",
    "",
    line("Product", product),
    qty ? line("Required Quantity", unit ? `${qty} ${unit}` : qty) : null,
    line("Name", input.name),
    line("Company", input.company),
    phoneLine(input.phone),
    msg ? `\nMessage: ${msg}` : null,
    "",
    "Please share the available product details and quotation.",
  ]);
}

export interface DealerInput {
  name: string;
  company: string;
  phone: string;
  email?: string;
  city: string;
  state: string;
  division: string;
  businessType: string;
  message?: string;
}

export function buildDealerMessage(input: DealerInput): string {
  const msg = cleanMultiline(input.message);
  return compose([
    "Hello APS,",
    "",
    "I am interested in becoming an APS dealer / distributor.",
    "",
    line("Name", input.name),
    line("Company", input.company),
    phoneLine(input.phone),
    line("Email", input.email),
    line("City", input.city),
    line("State", input.state),
    line("Interested Division", input.division),
    line("Business Type", input.businessType),
    msg ? `\nMessage: ${msg}` : null,
    "",
    "Please share the partnership details.",
  ]);
}

export interface ContactInput {
  name: string;
  company?: string;
  phone: string;
  division: string;
  product?: string;
  message: string;
}

export function buildContactMessage(input: ContactInput): string {
  return compose([
    "Hello APS,",
    "",
    line("Name", input.name),
    line("Company", input.company),
    phoneLine(input.phone),
    line("Division", input.division),
    line("Product", input.product),
    "",
    `Message: ${cleanMultiline(input.message)}`,
  ]);
}

/** Pre-filled text for the floating WhatsApp button. */
export function buildContextMessage(productName?: string | null): string {
  const name = cleanLine(productName);
  return name
    ? `Hello APS, I would like to know more about ${name}. Please share the product details and quotation.`
    : "Hello APS, I would like to know more about your products. Please share the details.";
}
