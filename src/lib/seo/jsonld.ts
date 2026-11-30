/**
 * JSON-LD builders. Only confirmed facts: no prices, offers, ratings,
 * reviews, founding dates or opening hours unless configured.
 */
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/asset";
import { imageUrl } from "@/lib/images";
import type { Division, Product } from "@/types";

const orgId = `${absoluteUrl("/")}#organization`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: `${contactConfig.address.line1}, ${contactConfig.address.line2}`,
  addressLocality: contactConfig.address.city,
  postalCode: contactConfig.address.postalCode,
  addressRegion: contactConfig.address.region,
  addressCountry: contactConfig.address.countryCode,
};

export function organizationJsonLd(divisions: Division[]) {
  const logo = imageUrl("/images/brand/aps-enterprises-logo", 640);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    ...(logo && { logo: absoluteUrl(logo) }),
    description: siteConfig.description,
    address: postalAddress,
    telephone: contactConfig.phone.e164,
    ...(contactConfig.email ? { email: contactConfig.email } : {}),
    ...(contactConfig.social.length > 0 ? { sameAs: contactConfig.social.map((s) => s.href) } : {}),
    department: divisions.map((d) => ({
      "@type": "Organization",
      name: d.name,
      description: d.tagline,
      url: absoluteUrl(`/products/${d.id}/`),
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contactConfig.phone.e164,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi", "gu"],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    publisher: { "@id": orgId },
    inLanguage: "en-IN",
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${absoluteUrl("/")}#localbusiness`,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    telephone: contactConfig.phone.e164,
    address: postalAddress,
    parentOrganization: { "@id": orgId },
    ...(contactConfig.geo && {
      geo: { "@type": "GeoCoordinates", ...contactConfig.geo },
    }),
    ...(contactConfig.openingHours ? { openingHours: contactConfig.openingHours } : {}),
    ...(contactConfig.email ? { email: contactConfig.email } : {}),
    hasMap: contactConfig.mapsUrl,
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function productJsonLd(product: Product, division: Division, categoryName: string) {
  const images = [product.featuredImage, ...product.gallery]
    .map((img) => imageUrl(img.src))
    .filter((x): x is string => Boolean(x))
    .map((u) => absoluteUrl(u));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description.join(" "),
    image: images,
    category: categoryName,
    brand: { "@type": "Brand", name: "APS" },
    manufacturer: { "@type": "Organization", name: division.name, parentOrganization: { "@id": orgId } },
    url: absoluteUrl(`/products/${product.division}/${product.slug}/`),
    ...(product.specifications.length > 0 && {
      additionalProperty: product.specifications.map((s) => ({
        "@type": "PropertyValue",
        name: s.label,
        value: s.value,
      })),
    }),
  };
}
