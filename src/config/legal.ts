/**
 * Legal page status. The Privacy Policy and Terms are drafts written for a
 * static, WhatsApp-only enquiry website. Set `reviewed` to true only after
 * APS (and ideally a lawyer) has approved both texts; until then a visible
 * notice is shown on both pages. See the README launch checklist.
 */
export const legalConfig = {
  reviewed: false,
  lastUpdated: "30 November 2026",
} as const;
