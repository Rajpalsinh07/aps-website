import type { Category } from "@/types";

/** Proposed grouping, pending confirmation from APS. */
export const categories: Category[] = [
  // APS Enterprises
  { id: "packaging-tapes", divisionId: "aps-enterprises", name: "Packaging Tapes", icon: "package", sortOrder: 1 },
  { id: "masking-tapes", divisionId: "aps-enterprises", name: "Masking & Surface Protection", icon: "paintbrush", sortOrder: 2 },
  { id: "mounting-tapes", divisionId: "aps-enterprises", name: "Mounting & Bonding Tapes", icon: "layers", sortOrder: 3 },
  { id: "safety-tapes", divisionId: "aps-enterprises", name: "Safety Tapes", icon: "shield-alert", sortOrder: 4 },
  { id: "insulation-tapes", divisionId: "aps-enterprises", name: "Electrical Insulation Tapes", icon: "zap", sortOrder: 5 },
  { id: "stretch-film", divisionId: "aps-enterprises", name: "Stretch Film", icon: "boxes", sortOrder: 6 },
  // APS Industries
  { id: "wiring-accessories", divisionId: "aps-industries", name: "Plugs & Bulb Holders", icon: "plug", sortOrder: 1 },
  { id: "boxes", divisionId: "aps-industries", name: "Boxes & Enclosures", icon: "box", sortOrder: 2 },
  { id: "conduits", divisionId: "aps-industries", name: "Conduits & Cable Fixing", icon: "cable", sortOrder: 3 },
];
