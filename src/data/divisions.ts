import type { Division } from "@/types";

export const divisions: Division[] = [
  {
    id: "aps-enterprises",
    slug: "aps-enterprises",
    name: "APS Enterprises",
    shortName: "Enterprises",
    tagline: "Adhesive Tapes & Packaging Solutions",
    shortDescription:
      "Masking, packing, double-sided, foam, safety and PVC insulation tapes, plus stretch film for packaging and everyday industrial use.",
    description: [
      "APS Enterprises manufactures self-adhesive tapes and packaging materials under the APS Self Adhesive Tape brand, from Ahmedabad, Gujarat.",
      "The range covers tapes for carton sealing, painting and surface masking, mounting and fixing, safety marking and electrical insulation, together with stretch film for pallet wrapping and product bundling.",
    ],
    logo: {
      src: "/images/brand/aps-enterprises-logo",
      alt: "APS Self Adhesive Tape – APS Enterprises logo",
      status: "approved",
    },
    heroImage: {
      src: "/images/divisions/aps-enterprises-range",
      alt: "APS transparent and orange BOPP packing tape rolls",
      status: "illustrative",
    },
    accent: "red",
    catalogueId: "aps-enterprises-catalogue",
    sortOrder: 1,
    seo: {
      title: "APS Enterprises – Adhesive Tapes & Packaging Solutions",
      description:
        "Masking, BOPP packing, double-sided, foam, anti-slip and PVC FR tapes plus stretch film from APS Enterprises, Ahmedabad. Send a wholesale enquiry.",
    },
  },
  {
    id: "aps-industries",
    slug: "aps-industries",
    name: "APS Industries",
    shortName: "Industries",
    tagline: "Electrical Products & Accessories",
    shortDescription:
      "Plugs, bulb holders, gang boxes, cable clamps and conduit pipes for residential, commercial and industrial wiring.",
    description: [
      "APS Industries manufactures electrical products and wiring accessories from Ahmedabad, Gujarat.",
      "The range includes plugs and bulb holders, boxes for modular and conventional wiring, cable clamps, and flexible and rigid conduit pipes for neat, protected installations.",
    ],
    logo: {
      src: "/images/brand/aps-industries-logo",
      alt: "APS Industries logo",
      status: "approved",
    },
    heroImage: {
      src: "/images/divisions/aps-industries-range",
      alt: "APS Industries two-pin plug, bulb holder, gang boxes and conduit pipes",
      status: "illustrative",
    },
    accent: "navy",
    catalogueId: "aps-industries-catalogue",
    sortOrder: 2,
    seo: {
      title: "APS Industries – Electrical Products & Accessories",
      description:
        "Two-pin plugs, bulb holders, gang boxes, cable clamps and conduit pipes from APS Industries, Ahmedabad. Enquire for wholesale and dealer supply.",
    },
  },
];
