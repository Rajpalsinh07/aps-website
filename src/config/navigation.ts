import type { UiDict } from "@/i18n/ui";

/** A navigation link; `key` picks its label from the interface dictionary (`ui.nav`). */
export interface NavItem {
  key: keyof UiDict["nav"];
  href: string;
}

/** Primary navigation (Products opens the mega menu). */
export const mainNav: NavItem[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/about/" },
  { key: "products", href: "/products/" },
  { key: "applications", href: "/applications/" },
  { key: "catalogues", href: "/catalogues/" },
  { key: "contact", href: "/contact/" },
];

/** Secondary links shown in the top bar and the mobile menu. */
export const secondaryNav: NavItem[] = [{ key: "becomeDealer", href: "/become-a-dealer/" }];

export const footerQuickLinks: NavItem[] = [
  { key: "about", href: "/about/" },
  { key: "allProducts", href: "/products/" },
  { key: "applications", href: "/applications/" },
  { key: "catalogues", href: "/catalogues/" },
  { key: "becomeDealer", href: "/become-a-dealer/" },
  { key: "contact", href: "/contact/" },
];

export const legalLinks: NavItem[] = [
  { key: "privacy", href: "/privacy-policy/" },
  { key: "terms", href: "/terms-and-conditions/" },
];
