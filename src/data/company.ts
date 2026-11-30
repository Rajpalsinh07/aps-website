import type { Feature } from "@/types";

/**
 * Company copy. Only confirmed facts: APS is an Ahmedabad-based manufacturer
 * and a new business (startup), so there is no founding year, capacity,
 * customer count, certification or achievement anywhere on the site.
 */
export const company = {
  name: "APS",
  shortIntro:
    "APS is an Ahmedabad-based manufacturer of adhesive tapes, packaging solutions and electrical accessories, working through two divisions: APS Enterprises and APS Industries.",
  intro: [
    "APS makes everyday products that businesses and homes rely on: tapes that seal, mask, mount and insulate, film that wraps and bundles, and electrical accessories that connect and protect.",
    "From our base in Nava Naroda, Ahmedabad, we serve wholesalers, retailers, dealers, contractors and businesses who need dependable products and a responsive team to work with.",
  ],
  vision:
    "To become a trusted name for adhesive tapes, packaging and electrical accessories across Gujarat and beyond, known for consistent products and honest business relationships.",
  mission:
    "To offer a practical, well-presented range of products, respond quickly to every enquiry and build long-term partnerships with dealers, distributors and customers.",
  values: [
    { title: "Quality Commitment", description: "We focus on consistent products that do the job they are made for.", icon: "badge-check" },
    { title: "Customer Focus", description: "Every enquiry gets a clear, prompt answer from our team.", icon: "headset" },
    { title: "Honest Partnerships", description: "We build relationships with dealers and customers on transparency.", icon: "handshake" },
  ] satisfies Feature[],
};

/** Homepage "Why choose APS" – qualitative strengths only, no numbers. */
export const whyChoose: Feature[] = [
  { title: "Diverse Product Range", description: "Adhesive tapes, packaging film and electrical accessories from one manufacturer.", icon: "boxes" },
  { title: "Customer-Focused Service", description: "Direct contact with our team by phone or WhatsApp for every enquiry.", icon: "headset" },
  { title: "Bulk Enquiry Support", description: "Quotations for wholesale and bulk requirements, product by product.", icon: "package" },
  { title: "Versatile Applications", description: "Products for packaging, painting, mounting, safety and electrical work.", icon: "layers" },
  { title: "Business Partnership Opportunities", description: "Open to dealers, distributors, wholesalers and retailers.", icon: "handshake" },
  { title: "Product Quality Commitment", description: "A consistent, well-presented range under the APS brand.", icon: "badge-check" },
];
