/**
 * 1. Legacy store URLs redirect to haribhari.com, and pages removed in the December 2026
 *    rewrite redirect to their new page (src/lib/legacy-redirects.ts).
 *
 * 2. Admin gate, layer 1 of 2: Cloudflare Access.
 *    When CF_ACCESS_TEAM_DOMAIN and CF_ACCESS_AUD are set, every admin request
 *    (see requiresAdminAccess: /admin, /api/auth, Keystatic, and writes to the
 *    photo/produce/content APIs) must carry a valid Access JWT (layer 2 is the
 *    passphrase session, checked by the pages and API routes themselves). When
 *    neither is set, admin stays session-only and the dashboard shows a warning.
 *    Half-configured fails closed.
 */
import type { APIContext, MiddlewareNext } from 'astro';
import { defineMiddleware } from 'astro:middleware';
import { accessDecision, requiresAdminAccess, verifyAccessJwt } from './lib/access';
import { legacyRedirect, movedPage } from './lib/legacy-redirects';

/** Same headers public/_headers gives static assets; SSR responses need them too. */
const SECURITY_HEADERS: Record<string, string> = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000',
};

function withSecurityHeaders(res: Response): Response {
  const apply = (r: Response) => {
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!r.headers.has(k)) r.headers.set(k, v);
    return r;
  };
  try {
    return apply(res);
  } catch {
    // Immutable headers (e.g. a fetched response): copy into a new Response.
    return apply(new Response(res.body, res));
  }
}

const deny = (status: number, message: string) =>
  new Response(message, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });

export const onRequest = defineMiddleware(async (context, next) => withSecurityHeaders(await handle(context, next)));

const handle = async (context: APIContext, next: MiddlewareNext): Promise<Response> => {
  const moved = legacyRedirect(context.url) ?? movedPage(context.url);
  if (moved) {
    return new Response(null, {
      status: moved.status,
      headers: { Location: moved.location, 'Cache-Control': 'public, max-age=86400' },
    });
  }

  if (!requiresAdminAccess(context.url.pathname, context.request.method)) return next();

  const { env } = await import('cloudflare:workers');
  const decision = accessDecision(env);
  if (decision.mode === 'off') {
    context.locals.accessConfigured = false;
    return next();
  }
  if (decision.mode === 'misconfigured') {
    console.error(JSON.stringify({ msg: 'Cloudflare Access half-configured: set both CF_ACCESS_TEAM_DOMAIN and CF_ACCESS_AUD' }));
    return deny(503, 'Admin is temporarily unavailable.');
  }

  const token = context.request.headers.get('Cf-Access-Jwt-Assertion') ?? context.cookies.get('CF_Authorization')?.value ?? '';
  const identity = token ? await verifyAccessJwt(token, decision.cfg) : null;
  if (!identity) return deny(403, 'Forbidden');

  context.locals.accessConfigured = true;
  context.locals.adminEmail = identity.email;
  return next();
};
