/**
 * Brazilian phone helpers for lead capture (Frente B, 2026-12-27).
 * Pure functions — no React, no DOM — so they are unit-testable and
 * reusable by any form. Server-side validation in lib/api-lead.ts stays
 * the authority; these only shape/validate on the client.
 */

/** Keep only digits, dropping a leading Brazilian country code (55). */
export function phoneDigitsBR(input: string): string {
  const digits = String(input || '').replace(/\D/g, '');
  return digits.length > 11 && digits.startsWith('55')
    ? digits.slice(2, 13)
    : digits.slice(0, 11);
}

/** Progressive mask: (16) 99233-3344 / (16) 3232-4455 while typing. */
export function formatPhoneBR(input: string): string {
  const d = phoneDigitsBR(input);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  const local = d.slice(2);
  if (local.length <= 5) return `(${d.slice(0, 2)}) ${local}`;
  const splitAt = local.length === 9 ? 5 : 4;
  return `(${d.slice(0, 2)}) ${local.slice(0, splitAt)}-${local.slice(splitAt)}`;
}

/** DDD (11–99) + 8-digit landline or 9-digit mobile starting with 9. */
export function isValidPhoneBR(input: string): boolean {
  const d = phoneDigitsBR(input);
  if (!/^[1-9]{2}/.test(d)) return false;
  if (d.length === 10) return /^[2-5]\d{7}$/.test(d.slice(2));
  if (d.length === 11) return /^9\d{8}$/.test(d.slice(2));
  return false;
}

/** Pragmatic e-mail check (same shape the API enforces server-side). */
export function isValidEmail(input: string): boolean {
  const email = String(input || '').trim();
  return (
    email.length >= 5 &&
    email.length <= 160 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  );
}
