import { describe, expect, it } from "vitest";
import {
  buildContextMessage,
  buildDealerMessage,
  buildQuoteMessage,
  buildWhatsAppUrl,
  cleanLine,
  cleanMultiline,
} from "@/lib/whatsapp";

describe("buildQuoteMessage", () => {
  it("matches the brief's example format", () => {
    const msg = buildQuoteMessage({
      name: "Customer Name",
      company: "Company Name",
      phone: "9876543210",
      product: "APS Masking Tape",
      quantity: "100",
      quantityUnit: "Rolls",
    });
    expect(msg).toBe(
      [
        "Hello APS,",
        "",
        "I am interested in the following product:",
        "",
        "Product: APS Masking Tape",
        "Required Quantity: 100 Rolls",
        "Name: Customer Name",
        "Company: Company Name",
        "Phone: +91 98765 43210",
        "",
        "Please share the available product details and quotation.",
      ].join("\n"),
    );
  });

  it("omits empty optional fields and handles general enquiries", () => {
    const msg = buildQuoteMessage({ name: "Asha", phone: "+91 98250 12345", product: "General enquiry" });
    expect(msg).toContain("I would like to make a product enquiry.");
    expect(msg).not.toContain("Company:");
    expect(msg).not.toContain("Required Quantity:");
    expect(msg).toContain("Phone: +91 98250 12345");
  });

  it("strips control characters and keeps message line breaks", () => {
    const msg = buildQuoteMessage({
      name: "A\u0000li\tKhan",
      phone: "9876543210",
      product: "APS Gang Box",
      message: "Line one\r\n\r\n\r\n\r\nLine two\u202Ehidden",
    });
    expect(msg).toContain("Name: A li Khan");
    expect(msg).toContain("Message: Line one\n\nLine two");
    expect(msg).not.toMatch(/[\u0000-\u0008\u202E]/);
  });
});

describe("buildWhatsAppUrl", () => {
  it("URL-encodes the message for wa.me", () => {
    const url = buildWhatsAppUrl("Hello APS,\nQty: 10 & 20 #1 ?x=1 ગુજરાતી");
    expect(url.startsWith("https://wa.me/919724560691?text=")).toBe(true);
    const text = decodeURIComponent(url.split("?text=")[1]!);
    expect(text).toBe("Hello APS,\nQty: 10 & 20 #1 ?x=1 ગુજરાતી");
    expect(url.split("?text=")[1]).not.toMatch(/[\s&#?]/);
  });

  it("truncates very long messages", () => {
    const url = buildWhatsAppUrl("x".repeat(5000));
    expect(decodeURIComponent(url.split("?text=")[1]!).length).toBeLessThanOrEqual(1500);
  });
});

describe("other builders", () => {
  it("builds a dealer message with all fields", () => {
    const msg = buildDealerMessage({
      name: "Ravi",
      company: "Ravi Traders",
      phone: "07940001234",
      city: "Surat",
      state: "Gujarat",
      division: "Both divisions",
      businessType: "Distributor",
    });
    expect(msg).toContain("I am interested in becoming an APS dealer / distributor.");
    expect(msg).toContain("City: Surat");
    expect(msg).toContain("Phone: +91 79400 01234");
  });

  it("builds product-aware floating button messages", () => {
    expect(buildContextMessage("APS Foam Tape")).toContain("APS Foam Tape");
    expect(buildContextMessage()).toContain("your products");
  });

  it("cleans text", () => {
    expect(cleanLine("  a \n b  ")).toBe("a b");
    expect(cleanMultiline("a\n\n\n\nb")).toBe("a\n\nb");
  });
});
