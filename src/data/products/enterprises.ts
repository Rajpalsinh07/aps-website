import type { ImageAsset, Product } from "@/types";

/**
 * APS Enterprises – Adhesive Tapes & Packaging Solutions.
 *
 * Copy is based on the approved "APS Enterprises Product Catalogue" (Nov 2026).
 * Rules: no prices/MRP/packaging quantities; specifications only when printed
 * in the catalogue or confirmed in writing; unconfirmed colours/sizes omitted.
 */

const img = (slug: string, alt: string): ImageAsset => ({
  src: `/images/products/${slug}/main`,
  alt,
  status: "illustrative",
});

const card = (file: string, alt: string): ImageAsset => ({
  src: `/images/gallery/${file}`,
  alt,
  status: "illustrative",
});

export const enterprisesProducts: Product[] = [
  {
    id: "masking-tape",
    slug: "masking-tape",
    name: "APS Masking Tape",
    division: "aps-enterprises",
    category: "masking-tapes",
    status: "published",
    sortOrder: 1,
    shortDescription: "Paper tape for painting and surface masking.",
    description: [
      "APS Masking Tape is a paper-backed self-adhesive tape for masking surfaces during painting, decorating and finishing work.",
      "It is used to mark off edges, protect areas that should not be painted and hold light materials in place during DIY, workshop and automotive masking jobs.",
    ],
    featuredImage: img("masking-tape", "Two rolls of APS cream paper masking tape"),
    gallery: [card("masking-tape-card", "APS Masking Tape product sheet with painting, surface protection, DIY and automotive applications")],
    features: ["Paper backing", "Easy application", "Surface masking"],
    benefits: [
      "Helps keep paint lines neat when decorating walls, trims and furniture",
      "Protects surrounding surfaces during painting and finishing",
      "Handy for general-purpose marking and light holding in workshops",
    ],
    specifications: [],
    colours: [],
    sizes: [],
    applications: ["painting-decorating", "surface-protection", "automotive-masking"],
    relatedProductIds: ["double-sided-adhesive-tape", "bopp-packing-tape", "anti-slip-safety-tape"],
    keywords: ["masking", "paper tape", "painting tape", "crepe", "automotive masking"],
    featured: true,
    seo: {
      title: "APS Masking Tape – Paper Tape for Painting & Masking",
      description:
        "APS Masking Tape is a paper-backed tape for painting, decorating, surface protection and automotive masking. Wholesale enquiries from Ahmedabad.",
    },
  },
  {
    id: "bopp-packing-tape",
    slug: "bopp-packing-tape",
    name: "APS BOPP Packing Tape",
    division: "aps-enterprises",
    category: "packaging-tapes",
    status: "published",
    sortOrder: 2,
    shortDescription: "Self-adhesive packaging tape for carton sealing.",
    description: [
      "APS BOPP Packing Tape is a self-adhesive packaging tape for sealing cartons and boxes in dispatch, storage and shipping.",
      "It is available in transparent and coloured options, which helps businesses seal parcels neatly and, where needed, colour-code shipments.",
    ],
    featuredImage: img("bopp-packing-tape", "APS BOPP packing tape rolls in transparent, brown and coloured options"),
    gallery: [
      card("bopp-packing-tape-card", "APS BOPP Packing Tape product sheet with carton sealing, packaging, shipping and warehousing applications"),
      // Same photo as the APS Enterprises range image: reuse it instead of shipping a copy.
      { src: "/images/divisions/aps-enterprises-range", alt: "Stacks of APS transparent and orange BOPP packing tape", status: "illustrative" },
    ],
    features: ["Transparent and coloured options", "Carton sealing", "General packaging"],
    benefits: [
      "Suited to everyday carton sealing in dispatch and warehouse areas",
      "Coloured options can help identify parcels or batches",
      "A practical choice for e-commerce and retail packing tables",
    ],
    specifications: [],
    colours: [],
    sizes: [],
    applications: ["carton-sealing", "warehouse-packaging", "ecommerce-packaging"],
    relatedProductIds: ["stretch-film-roll", "masking-tape", "double-sided-adhesive-tape"],
    keywords: ["bopp", "packing tape", "packaging tape", "cello tape", "carton sealing", "brown tape", "transparent tape"],
    featured: true,
    seo: {
      title: "APS BOPP Packing Tape – Carton Sealing Tape",
      description:
        "APS BOPP Packing Tape for carton sealing, shipping and warehouse packaging, in transparent and coloured options. Bulk enquiries from Ahmedabad.",
    },
  },
  {
    id: "double-sided-adhesive-tape",
    slug: "double-sided-adhesive-tape",
    name: "APS Double-Sided Adhesive Tape",
    division: "aps-enterprises",
    category: "mounting-tapes",
    status: "published",
    sortOrder: 3,
    shortDescription: "Adhesive tape for mounting and fixing applications.",
    description: [
      "APS Double-Sided Adhesive Tape has adhesive on both faces, so two surfaces can be joined without visible fixings.",
      "It can be cut to the required size and is used for lightweight mounting, signage installation and craft or DIY work.",
    ],
    featuredImage: img("double-sided-adhesive-tape", "Two rolls of APS red-liner double-sided adhesive tape"),
    gallery: [
      card("double-sided-adhesive-tape-card", "APS Double-Sided Adhesive Tape product sheet with mounting, signage, automotive accessory and LED light applications"),
      card("double-sided-adhesive-tape-banner", "APS Double-Sided Adhesive Tape rolls"),
    ],
    features: ["Double-sided bonding", "Cut to required size", "Mounting applications"],
    benefits: [
      "Joins surfaces without screws or visible fixings",
      "Easy to cut for small or irregular parts",
      "Useful for signage, nameplates and craft projects",
    ],
    specifications: [],
    colours: [],
    sizes: [],
    applications: ["mounting-fixing"],
    relatedProductIds: ["foam-tape", "masking-tape", "bopp-packing-tape"],
    keywords: ["double sided", "double-sided tape", "mounting tape", "two sided tape", "signage tape"],
    featured: true,
    seo: {
      title: "APS Double-Sided Adhesive Tape – Mounting & Fixing",
      description:
        "APS Double-Sided Adhesive Tape for mounting, fixing, signage installation and crafts. Cut to size. Send a wholesale enquiry to APS, Ahmedabad.",
    },
  },
  {
    id: "foam-tape",
    slug: "foam-tape",
    name: "APS Foam Tape",
    division: "aps-enterprises",
    category: "mounting-tapes",
    status: "published",
    sortOrder: 4,
    shortDescription: "Foam-backed adhesive tape for mounting and spacing.",
    description: [
      "APS Foam Tape is a self-adhesive tape with a cushioned foam backing, used where mounting also needs a little spacing or cushioning.",
      "It can be cut to the required size for display fixing, nameplate installation and interior mounting work.",
    ],
    featuredImage: img("foam-tape", "White and black rolls of APS double-sided foam tape"),
    gallery: [
      card("foam-tape-card", "APS Foam Tape product sheet with mounting, signage, cable management and cushioning applications"),
      card("foam-tape-white-card", "APS white Foam Tape product sheet with mounting, fixing, spacing and cushioning applications"),
    ],
    features: ["Cushioned backing", "Cut to required size", "Spacing applications"],
    benefits: [
      "Foam layer helps mount items on slightly uneven surfaces",
      "Adds a small gap where spacing is required",
      "Suitable for displays, nameplates and interior fixtures",
    ],
    specifications: [],
    colours: [],
    sizes: [],
    applications: ["mounting-fixing"],
    relatedProductIds: ["double-sided-adhesive-tape", "anti-slip-safety-tape", "masking-tape"],
    keywords: ["foam tape", "double sided foam", "mounting", "cushion tape", "spacer tape"],
    featured: false,
    seo: {
      title: "APS Foam Tape – Foam-Backed Mounting Tape",
      description:
        "APS Foam Tape with cushioned foam backing for mounting, display fixing and spacing. Cut to size. Wholesale and dealer enquiries welcome.",
    },
  },
  {
    id: "stretch-film-roll",
    slug: "stretch-film-roll",
    name: "APS Stretch Film Roll",
    division: "aps-enterprises",
    category: "stretch-film",
    status: "published",
    sortOrder: 5,
    shortDescription: "Wrapping film for bundling and packaging.",
    description: [
      "APS Stretch Film Roll is a transparent wrapping film for securing goods on pallets and bundling products together.",
      "It is used in warehouses, dispatch areas and storage to keep loads together and protect them from dust during handling.",
    ],
    featuredImage: img("stretch-film-roll", "Roll of APS transparent stretch film"),
    gallery: [
      card("stretch-film-roll-card", "APS Stretch Film Roll product sheet with pallet wrapping, load securing and furniture packaging applications"),
      card("stretch-film-roll-detail", "APS Stretch Film Roll close-up showing transparent film"),
    ],
    features: ["Transparent film", "Stretch wrapping", "Product bundling"],
    benefits: [
      "Keeps cartons and goods together on pallets",
      "Transparent, so wrapped items stay visible",
      "Helps protect stored stock from dust",
    ],
    specifications: [],
    colours: [],
    sizes: [],
    applications: ["pallet-wrapping", "warehouse-packaging", "product-bundling"],
    relatedProductIds: ["bopp-packing-tape", "anti-slip-safety-tape", "masking-tape"],
    keywords: ["stretch film", "stretch wrap", "pallet wrap", "shrink wrap", "lldpe", "wrapping film"],
    featured: true,
    seo: {
      title: "APS Stretch Film Roll – Pallet & Bundle Wrapping",
      description:
        "APS Stretch Film Roll for pallet wrapping, warehouse storage and product bundling. Transparent film. Bulk enquiries from APS Enterprises, Ahmedabad.",
    },
  },
  {
    id: "anti-slip-safety-tape",
    slug: "anti-slip-safety-tape",
    name: "APS Anti-Slip Safety Tape",
    division: "aps-enterprises",
    category: "safety-tapes",
    status: "published",
    sortOrder: 6,
    shortDescription: "Textured grip tape for slip-resistant surfaces.",
    description: [
      "APS Anti-Slip Safety Tape has a textured surface that adds grip to steps, ramps and walkways.",
      "It is also used to mark edges and zones in industrial areas, available in plain and hazard-striped designs as shown.",
    ],
    featuredImage: img("anti-slip-safety-tape", "APS anti-slip safety tape in black and black-yellow hazard stripes"),
    gallery: [card("anti-slip-safety-tape-card", "APS Anti-Slip Safety Tape product sheet with stairs, ramps, industrial areas and walkway applications")],
    features: ["Textured surface", "Safety marking", "Grip applications"],
    benefits: [
      "Adds a textured grip layer to stairs and ramps",
      "Makes step edges and zones easier to see",
      "Suitable for factories, warehouses, shops and homes",
    ],
    specifications: [],
    colours: [],
    sizes: [],
    applications: ["industrial-safety"],
    relatedProductIds: ["foam-tape", "a2-pvc-fr-tape", "stretch-film-roll"],
    keywords: ["anti slip", "anti-skid", "grip tape", "safety tape", "hazard tape", "stair tape"],
    featured: true,
    seo: {
      title: "APS Anti-Slip Safety Tape – Grip Tape for Stairs & Ramps",
      description:
        "APS Anti-Slip Safety Tape with a textured grip surface for stairs, walkways, ramps and industrial areas. Enquire for wholesale supply.",
    },
  },
  {
    id: "a2-pvc-fr-tape",
    slug: "a2-pvc-fr-tape",
    name: "APS A-2 PVC FR Tape",
    division: "aps-enterprises",
    category: "insulation-tapes",
    status: "published",
    sortOrder: 7,
    shortDescription: "PVC insulation tape for electrical applications.",
    description: [
      "APS A-2 PVC FR Tape is a PVC insulation tape for wrapping and insulating wire joints in electrical work.",
      "Different tape colours make it easy to identify wires and circuits during wiring, panel work and cable bundling.",
    ],
    featuredImage: img("a2-pvc-fr-tape", "Stack of APS A-2 PVC FR insulation tape rolls in yellow, green, blue, red and black"),
    gallery: [],
    features: ["PVC insulation tape", "Colour identification", "Wire wrapping"],
    benefits: [
      "Wraps wire joints neatly during installation and repair",
      "Colours help with wire and phase identification",
      "Useful for electricians, panel builders and maintenance teams",
    ],
    specifications: [],
    colours: [],
    sizes: [],
    applications: ["electrical-insulation", "cable-management"],
    relatedProductIds: ["g20-premium-gold-fr-pvc-tape", "flexible-conduit-pipe", "single-click-clamp"],
    keywords: ["pvc tape", "insulation tape", "electrical tape", "fr tape", "a2", "a-2", "wire tape"],
    featured: false,
    seo: {
      title: "APS A-2 PVC FR Tape – Electrical Insulation Tape",
      description:
        "APS A-2 PVC FR Tape for wire insulation, panel work and cable bundling, with colour identification. Wholesale enquiries from Ahmedabad.",
    },
  },
  {
    id: "g20-premium-gold-fr-pvc-tape",
    slug: "g20-premium-gold-fr-pvc-tape",
    name: "APS G-20 Premium Gold FR PVC Tape",
    division: "aps-enterprises",
    category: "insulation-tapes",
    status: "published",
    sortOrder: 8,
    shortDescription: "Premium Gold PVC insulation adhesive tape.",
    description: [
      "APS G-20 Premium Gold FR PVC Tape is the premium PVC insulation adhesive tape in the APS range.",
      "It is used for electrical insulation, switchboard wiring and cable identification in residential, commercial and industrial installations.",
    ],
    featuredImage: {
      src: "/images/products/g20-premium-gold-fr-pvc-tape/main",
      alt: "APS G-20 Premium Gold FR PVC insulation tape rolls with retail box",
      status: "illustrative",
    },
    gallery: [],
    features: ["PVC insulation tape", "Premium Gold grade", "Switchboard wiring"],
    benefits: [
      "Suited to switchboard and panel wiring work",
      "Helps identify cables during installation and maintenance",
      "A premium option alongside A-2 PVC FR Tape",
    ],
    specifications: [
      { label: "Length", value: "8 m", source: "catalogue" },
      { label: "Width", value: "16 mm", source: "catalogue" },
      { label: "Thickness", value: "0.14 mm", source: "catalogue" },
    ],
    colours: [],
    sizes: [],
    applications: ["electrical-insulation", "electrical-installations", "cable-management"],
    relatedProductIds: ["a2-pvc-fr-tape", "gang-box", "electrical-conduit-pipe"],
    keywords: ["g20", "g-20", "gold tape", "pvc insulation tape", "fr pvc", "electrical tape"],
    featured: true,
    seo: {
      title: "APS G-20 Premium Gold FR PVC Insulation Tape",
      description:
        "APS G-20 Premium Gold FR PVC Tape, 8 m × 16 mm × 0.14 mm, for electrical insulation, switchboard wiring and cable identification.",
    },
  },
];
