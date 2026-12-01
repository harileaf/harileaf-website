// The store moved to haribhari.com and these paths now redirect there, but keep the
// check so a stray render never tags a page whose CSP blocks outside scripts.
const isStoreTransactionalPath = (pathname: string) => /^\/(cart|checkout|review)\/?$|^\/order(\/|$)/.test(pathname);

/**
 * Google Analytics 4 Measurement IDs, one per site, all in the company's
 * Analytics account "Harileaf Agri Tech LLP". Keyed by hostname so the same
 * code never sends one site's visits to the other's property.
 */
export const GA_MEASUREMENT_IDS: Readonly<Record<string, string>> = {
  'harileaf.org': 'G-NGGWY37YPN',
  'haribhari.com': 'G-QHQM372805',
};

/**
 * The Measurement ID to tag this page with, or null for no tag.
 *
 * No tag on:
 * - unknown hosts (localhost, previews, workers.dev), so testing never pollutes the reports;
 * - cart, checkout, order and review pages, whose CSP blocks outside scripts.
 */
export function gaMeasurementId(hostname: string, pathname: string): string | null {
  const host = hostname.toLowerCase().replace(/^www\./, '');
  const id = GA_MEASUREMENT_IDS[host];
  if (!id) return null;
  if (isStoreTransactionalPath(pathname)) return null;
  return id;
}
