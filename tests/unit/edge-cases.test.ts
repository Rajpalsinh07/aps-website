import { describe, expect, it } from "vitest";
import {
  buildContactMessage,
  buildQuoteMessage,
  buildWhatsAppUrl,
  cleanLine,
  cleanMultiline,
  dropLoneSurrogates,
  truncate,
} from "@/lib/whatsapp";

const decode = (url: string) => decodeURIComponent(url.split("text=")[1]!);

describe("form edge cases", () => {
  it("never splits an emoji when truncating long messages", () => {
    const msg = "a".repeat(1498) + "\u{1F600}\u{1F600}";
    const url = buildWhatsAppUrl(msg);
    const text = decode(url);
    expect(text.endsWith("\u2026")).toBe(true);
    expect(text.length).toBeLessThanOrEqual(1500);
    expect(dropLoneSurrogates(text)).toBe(text);
  });

  it("truncate leaves short text unchanged", () => {
    expect(truncate("hello", 10)).toBe("hello");
    expect(truncate("abcdef", 4)).toBe("abc\u2026");
  });

  it("drops lone surrogates but keeps real emoji", () => {
    expect(dropLoneSurrogates("a\uD83Db")).toBe("ab");
    expect(dropLoneSurrogates("a\uDE00b")).toBe("ab");
    expect(dropLoneSurrogates("ok \u{1F44D}")).toBe("ok \u{1F44D}");
    expect(() => buildWhatsAppUrl(cleanLine("bad \uD83D text"))).not.toThrow();
  });

  it("round-trips Gujarati, Hindi and emoji through the WhatsApp URL", () => {
    const message = buildQuoteMessage({
      name: "\u0AB0\u0AAE\u0AC7\u0AB6 \u0AAA\u0A9F\u0AC7\u0AB2",
      phone: "9876543210",
      product: "APS Masking Tape",
      message: "\u0928\u092E\u0938\u094D\u0924\u0947 \u{1F44D}\n\u0AAA\u0ABE\u0A82\u0A9A\u0AB8\u0ACB \u0AB0\u0ACB\u0AB2",
    });
    expect(decode(buildWhatsAppUrl(message))).toBe(message);
    expect(message).toContain("Name: \u0AB0\u0AAE\u0AC7\u0AB6 \u0AAA\u0A9F\u0AC7\u0AB2");
  });

  it("keeps line breaks in messages but not in single-line fields", () => {
    expect(cleanLine("a\nb")).toBe("a b");
    expect(cleanMultiline("a\n\n\n\nb")).toBe("a\n\nb");
  });

  it("builds the contact message with optional fields omitted", () => {
    const msg = buildContactMessage({ name: "Asha", phone: "9876543210", division: "APS Industries", message: "Hi" });
    expect(msg).not.toContain("Company:");
    expect(msg).not.toContain("Product:");
    expect(msg).toContain("Division: APS Industries");
  });
});

describe("optional phone on quote and contact forms", () => {
  const base = { name: "Asha", product: "Masking Tape", unit: "Rolls" };
  it("accepts an empty phone but rejects an invalid one", async () => {
    const { quoteFormSchema, dealerFormSchema } = await import("@/lib/schemas/forms");
    expect(quoteFormSchema.safeParse({ ...base, phone: "" }).success).toBe(true);
    expect(quoteFormSchema.safeParse({ ...base, phone: "123" }).success).toBe(false);
    // The dealer form still requires it.
    expect(dealerFormSchema.shape.phone.safeParse("").success).toBe(false);
  });
});
