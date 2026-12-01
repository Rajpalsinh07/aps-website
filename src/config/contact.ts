/**
 * Single source of truth for contact details.
 *
 * Only confirmed facts belong here. Optional fields are left empty until APS
 * confirms them; components hide anything that is empty, so nothing is
 * invented on the website.
 */

export interface SocialLink {
  label: string;
  href: string;
}

export const contactConfig = {
  phone: {
    /** E.164 format, used for tel: links and schema. */
    e164: "+919724560691",
    display: "+91 97245 60691",
  },
  whatsapp: {
    /** Digits only, country code first, as required by wa.me links. */
    number: "919724560691",
  },
  address: {
    line1: "3-H, Part-1, Amarnath Estate",
    line2: "Dehgam Road, Nava Naroda",
    city: "Ahmedabad",
    postalCode: "382330",
    region: "Gujarat",
    regionCode: "GJ",
    country: "India",
    countryCode: "IN",
  },
  /** Short form for the top bar. */
  locationShort: "Ahmedabad, Gujarat, India",
  /** Official Google Maps place link for APS (used by every "Get directions" link and JSON-LD `hasMap`). */
  mapsUrl: "https://maps.app.goo.gl/JPL2AdJiRKg926Q1A",
  /** Optional, not yet confirmed. Leave empty to hide. */
  email: "" as string,
  /** Optional, not yet confirmed. Leave empty to hide. e.g. "Mo-Sa 09:30-18:30" */
  openingHours: "" as string,
  /** Optional geo coordinates for LocalBusiness schema. */
  geo: null as { latitude: number; longitude: number } | null,
  /** Only add profiles that actually exist. */
  social: [] as SocialLink[],
} as const;

export const fullAddress = [
  contactConfig.address.line1,
  contactConfig.address.line2,
  `${contactConfig.address.city} – ${contactConfig.address.postalCode}`,
  `${contactConfig.address.region}, ${contactConfig.address.country}`,
].join(", ");
