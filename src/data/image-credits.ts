/**
 * Licence record for every third-party image used on the website
 * (e.g. Unsplash/Pexels application photos). APS-supplied and APS-approved
 * AI images do not need an entry. Add one row per file before publishing it.
 */
export interface ImageCredit {
  /** Image key, e.g. `/images/applications/carton-sealing`. */
  src: string;
  author: string;
  source: string;
  sourceUrl: string;
  licence: string;
}

export const imageCredits: ImageCredit[] = [];
