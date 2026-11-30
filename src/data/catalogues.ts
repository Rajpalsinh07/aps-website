import type { Catalogue } from "@/types";

export const catalogues: Catalogue[] = [
  {
    id: "aps-enterprises-catalogue",
    divisionId: "aps-enterprises",
    title: "APS Enterprises Product Catalogue",
    description:
      "Adhesive tapes and packaging solutions: masking, BOPP packing, double-sided, foam, anti-slip, PVC FR and G-20 tapes, and stretch film, with applications for each product.",
    cover: {
      src: "/images/catalogues/aps-enterprises-cover",
      alt: "Cover of the APS Enterprises Product Catalogue",
      status: "approved",
    },
    file: "/catalogues/aps-enterprises-product-catalogue.pdf",
    fileSizeLabel: "",
    pages: 10,
  },
  {
    id: "aps-industries-catalogue",
    divisionId: "aps-industries",
    title: "APS Industries Product Catalogue",
    description:
      "Electrical products and accessories: two-pin plug, simple and modular bulb holders, gang box, single click clamp, and flexible and rigid conduit pipes.",
    cover: {
      src: "/images/catalogues/aps-industries-cover",
      alt: "Cover of the APS Industries Product Catalogue",
      status: "approved",
    },
    file: "/catalogues/aps-industries-product-catalogue.pdf",
    fileSizeLabel: "",
    pages: 9,
  },
];
