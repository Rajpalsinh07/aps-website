import type { NavLink } from "@/types";

/** Primary navigation (Products opens the mega menu). */
export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Products", href: "/products/" },
  { label: "Applications", href: "/applications/" },
  { label: "Catalogues", href: "/catalogues/" },
  { label: "Contact Us", href: "/contact/" },
];

/** Secondary links shown in the top bar and the mobile menu. */
export const secondaryNav: NavLink[] = [
  { label: "Become a Dealer", href: "/become-a-dealer/" },
];

export const footerQuickLinks: NavLink[] = [
  { label: "About Us", href: "/about/" },
  { label: "All Products", href: "/products/" },
  { label: "Applications", href: "/applications/" },
  { label: "Catalogues", href: "/catalogues/" },
  { label: "Become a Dealer", href: "/become-a-dealer/" },
  { label: "Contact Us", href: "/contact/" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms and Conditions", href: "/terms-and-conditions/" },
];
