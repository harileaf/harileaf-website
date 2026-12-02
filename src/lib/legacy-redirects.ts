/**
 * The retail store moved from harileaf.org to haribhari.com (docs/haribhari-split.md).
 * Old store URLs answer with a permanent redirect to the same path and query on
 * haribhari.com. Page URLs get 301; the payment/courier webhooks get 308 so a
 * POST stays a POST with its body while Razorpay/Shiprocket are re-pointed.
 *
 * Called from src/middleware.ts. None of these paths exist as files in
 * dist/client, so Cloudflare's asset layer passes them to the Worker, where
 * they reach the on-demand 404 route and therefore the middleware.
 */

export const RETAIL_ORIGIN = 'https://haribhari.com';

/** Whole sections: the path itself and everything below it (/shop, /shop/, /shop/x). */
const SECTIONS = [
  '/shop',
  '/cart',
  '/checkout',
  '/order',
  '/review',
  '/recipes',
  '/learn',
  '/our-process',
  '/shipping-policy',
  '/refund-policy',
  '/grievance',
  '/turmeric',
  '/international',
  '/rice',
  '/spices',
  '/media',
];

/** Single files. */
const EXACT = ['/feeds/google.xml', '/sitemap-store.xml'];

/** POST endpoints that must keep method and body. */
const WEBHOOKS = ['/api/webhooks/razorpay', '/api/webhooks/courier'];

/** Lowercased, slash-collapsed, without trailing slashes (so /Shop//, /shop/ and /shop all match). */
function normalise(pathname: string): string {
  let p = pathname;
  try {
    p = decodeURIComponent(p);
  } catch {
    // malformed escape: match on the raw path
  }
  return p.toLowerCase().replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/';
}

/** The redirect for a legacy store URL, or null when the path belongs to harileaf.org. */
export function legacyRedirect(url: URL): { status: 301 | 308; location: string } | null {
  const p = normalise(url.pathname);
  const location = `${RETAIL_ORIGIN}${url.pathname}${url.search}`;

  if (WEBHOOKS.includes(p)) return { status: 308, location };

  const inSection = SECTIONS.some((s) => p === s || p.startsWith(`${s}/`));
  // Product pages moved; /produce itself stays here as the bulk-produce page.
  const productPage = p.startsWith('/produce/') && p.length > '/produce/'.length;
  if (inSection || productPage || EXACT.includes(p)) return { status: 301, location };

  return null;
}

/**
 * Pages removed in the December 2026 rewrite, and the page on this site that
 * replaced each: the path itself and everything below it. Checked from
 * src/middleware.ts after legacyRedirect.
 */
const MOVED: ReadonlyArray<readonly [from: string, to: string]> = [
  ['/solutions', '/technology/'],
  ['/farms', '/our-farm/'],
];

/** The redirect for a removed page, or null when the path is current. */
export function movedPage(url: URL): { status: 301; location: string } | null {
  const p = normalise(url.pathname);
  for (const [from, to] of MOVED) if (p === from || p.startsWith(`${from}/`)) return { status: 301, location: to };
  return null;
}
