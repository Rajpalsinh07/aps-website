/**
 * Indian phone number helpers.
 * Accepts: 9876543210, 09876543210, +91 98765 43210, 91-98765-43210.
 * Mobile numbers start with 6–9. Landlines (STD code + number, 10 digits
 * after the trunk 0) are also accepted for business enquiries.
 */

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** Returns the 10-digit national number, or null if invalid. */
export function normaliseIndianPhone(value: string): string | null {
  let d = digitsOnly(value);
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length !== 10) return null;
  // Mobile (6-9xxxxxxxx) or landline with STD code (2-5 start, no leading 0/1).
  if (!/^[2-9]\d{9}$/.test(d)) return null;
  return d;
}

export function isValidIndianPhone(value: string): boolean {
  return normaliseIndianPhone(value) !== null;
}

/** "+91 98765 43210" */
export function formatIndianPhone(national: string): string {
  return `+91 ${national.slice(0, 5)} ${national.slice(5)}`;
}
