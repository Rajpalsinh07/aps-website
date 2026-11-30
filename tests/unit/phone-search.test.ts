import { describe, expect, it } from "vitest";
import { isValidIndianPhone, normaliseIndianPhone } from "@/lib/phone";
import { searchProducts, type SearchableProduct } from "@/lib/search";

describe("Indian phone numbers", () => {
  it.each([
    ["9876543210", "9876543210"],
    ["+91 98765 43210", "9876543210"],
    ["91-98765-43210", "9876543210"],
    ["09876543210", "9876543210"],
    ["079 4000 1234", "7940001234"],
  ])("accepts %s", (input, expected) => {
    expect(normaliseIndianPhone(input)).toBe(expected);
  });

  it.each(["12345", "0123456789", "1234567890", "98765432101234", "abc"])("rejects %s", (input) => {
    expect(isValidIndianPhone(input)).toBe(false);
  });
});

const products: SearchableProduct[] = [
  { id: "masking-tape", name: "APS Masking Tape", division: "aps-enterprises", divisionName: "APS Enterprises", category: "masking-tapes", categoryName: "Masking & Surface Protection", shortDescription: "Paper tape for painting", keywords: ["painting tape"] },
  { id: "gang-box", name: "APS Gang Box", division: "aps-industries", divisionName: "APS Industries", category: "boxes", categoryName: "Boxes & Enclosures", shortDescription: "Electrical box", keywords: ["switch box"] },
  { id: "g20", name: "APS G-20 Premium Gold FR PVC Tape", division: "aps-enterprises", divisionName: "APS Enterprises", category: "insulation-tapes", categoryName: "Electrical Insulation Tapes", shortDescription: "PVC insulation", keywords: ["g20", "electrical tape"] },
];

describe("searchProducts", () => {
  it("returns everything for an empty query", () => {
    expect(searchProducts("  ", products)).toHaveLength(3);
  });
  it("matches name, keywords and division", () => {
    expect(searchProducts("masking", products).map((p) => p.id)).toEqual(["masking-tape"]);
    expect(searchProducts("switch", products).map((p) => p.id)).toEqual(["gang-box"]);
    expect(searchProducts("g-20", products)[0]?.id).toBe("g20");
    expect(searchProducts("industries", products).map((p) => p.id)).toEqual(["gang-box"]);
  });
  it("requires all tokens", () => {
    expect(searchProducts("tape box", products)).toEqual([]);
  });
  it("ranks name matches first", () => {
    expect(searchProducts("tape", products)[0]?.id).toBe("masking-tape");
  });
});
