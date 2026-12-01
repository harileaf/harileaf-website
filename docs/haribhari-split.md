# harileaf.org / haribhari.com split

As of November 2026 harileaf.org is the agritech site only. The retail store moved to **https://haribhari.com** (separate repo and Worker).

## What moved

| Moved to haribhari.com | Stays on harileaf.org |
| :-- | :-- |
| Shop, cart, checkout, order pages and invoices, reviews | Home, Technology, Solutions & Farms, farm profiles (`/farms/*`), About, Contact |
| Product pages `/rice/*`, `/spices/*`, `/produce/<slug>` and the hubs `/rice`, `/spices`, `/turmeric` | `/produce` — bulk/B2B produce showcase with an enquiry form and a "Buying for your home? Visit haribhari.com" link |
| Recipes (`/recipes`), guides (`/learn`), `/our-process`, `/international` | Privacy and Terms (now agritech-only, with a pointer to haribhari.com for retail) |
| Shipping, refund and grievance policies | `/admin`: farm photos, bulk produce list, produce-page text (KV + R2) |
| Store APIs (`/api/store/*`, `/api/admin/*`), webhooks, `/media/*` product images, Google Merchant feed, `sitemap-store.xml` | Keystatic CMS, `/api/auth`, `/api/photos`, `/api/produce`, `/api/content` |
| D1 database `harileaf-store`, cron triggers, rate limiter, Razorpay / Shiprocket / Resend / Turnstile store secrets, nightly D1 backup workflow | KV `HARILEAF_CMS`, R2 `HARILEAF_MEDIA`, Cloudflare Access admin gate |

### Redirects on harileaf.org

`src/middleware.ts` calls `legacyRedirect()` (`src/lib/legacy-redirects.ts`) before anything else. Path and query string are kept, the matcher ignores case, repeated slashes and trailing slashes:

- **301** to `https://haribhari.com<same path>?<same query>`: `/shop*`, `/cart*`, `/checkout*`, `/order*`, `/review*`, `/recipes*`, `/learn*`, `/our-process*`, `/shipping-policy*`, `/refund-policy*`, `/grievance*`, `/turmeric*`, `/international*`, `/rice` and `/rice/*`, `/spices` and `/spices/*`, `/produce/<slug>` (not `/produce` itself), `/feeds/google.xml`, `/sitemap-store.xml`, `/media/*`.
- **308** (method and body kept) for `/api/webhooks/razorpay` and `/api/webhooks/courier`, as a safety net while the providers are re-pointed. Astro's built-in CSRF check refuses cross-site *form-encoded* POSTs before middleware runs; both providers send JSON, which passes.

Why middleware and not `public/_redirects`: Workers static assets do support `_redirects` (including 308 and splats), but it is case-sensitive, needs separate lines for each trailing-slash form, and the rules can't be unit-tested; in TypeScript the whole matcher lives in one tested function (`tests/legacy-redirects.test.ts`). None of these paths exist as files in `dist/client`, so the asset layer hands them to the Worker; the 404 route is on-demand (`prerender = false`), so the middleware runs for them.

`wrangler.toml` sets `[triggers] crons = []` so the first deploy of this branch removes the store's cron triggers from the `harileaf` Worker (leaving `[triggers]` out would keep them firing). The D1, rate-limit and var bindings disappear on that deploy because `wrangler deploy` replaces bindings wholesale. The D1 database itself is not deleted.

## Cut-over order

`.github/workflows/deploy.yml` deploys `main` to the live `harileaf` Worker, and **the live store runs on that Worker today**. Merging this branch removes the store from harileaf.org immediately. So:

1. **haribhari.com is live** on its own Worker, with its own D1 (data copied or migrated from `harileaf-store`), secrets, crons and R2 product images. Check a full test order there.
2. **Re-point the webhooks** to haribhari.com and confirm a delivery succeeds:
   - Razorpay Dashboard → Webhooks → `https://haribhari.com/api/webhooks/razorpay` (same events and secret, or a new secret set on the haribhari Worker).
   - Shiprocket → Settings → API → Webhooks → `https://haribhari.com/api/webhooks/courier` (token set on the haribhari Worker).
   - Also update anything else that names harileaf.org for the store: Razorpay website/app URL and policy links, Google Merchant Center feed URL, Resend sending domain, Search Console (submit haribhari.com's sitemap), Google Business Profile shop link.
3. **Drain in-flight orders**: no unpaid checkouts or un-synced outbox rows left on the old Worker (orders placed after step 1 should all be on haribhari.com).
4. **Merge this branch** to `main` → deploy. Then check: `curl -sI https://harileaf.org/shop/` → `301` to `https://haribhari.com/shop/`; `curl -si -X POST -H 'content-type: application/json' -d '{}' https://harileaf.org/api/webhooks/razorpay` → `308`; `/`, `/technology/`, `/produce/`, `/admin` → 200.
5. Later: remove the old Razorpay/Shiprocket/Resend/Turnstile secrets from the `harileaf` Worker (`npx wrangler secret list` / `secret delete`), and delete the `harileaf-store` D1 once haribhari.com owns a verified copy.

## haribhari.org → harileaf.org (Cloudflare)

`haribhari.org` should permanently redirect to harileaf.org (path kept). It needs no Worker: a Single Redirect rule on the `haribhari.org` zone does it.

### DNS (zone `haribhari.org`)

The rule only runs on proxied traffic, so the hostnames need proxied placeholder records (the addresses are never contacted):

| Type | Name | Content | Proxy |
| :-- | :-- | :-- | :-- |
| A | `haribhari.org` (`@`) | `192.0.2.1` | Proxied (orange cloud) |
| AAAA | `haribhari.org` (`@`) | `100::` | Proxied |
| A | `www` | `192.0.2.1` | Proxied |
| AAAA | `www` | `100::` | Proxied |

SSL/TLS: Universal SSL covers the apex and `www` once the zone is active, so `https://haribhari.org` works before redirecting.

### Single Redirect rule

Dashboard → `haribhari.org` zone → **Rules → Redirect Rules → Create rule → Single Redirect**:

- **Rule name:** `haribhari.org to harileaf.org`
- **When incoming requests match:** Custom filter expression → *Edit expression*:
  ```
  (http.host in {"haribhari.org" "www.haribhari.org"})
  ```
- **Then:** Type **Dynamic**, expression:
  ```
  concat("https://harileaf.org", http.request.uri.path)
  ```
- **Status code:** `301`
- **Preserve query string:** on
- Deploy.

Check: `curl -sI 'https://www.haribhari.org/technology/?a=1'` → `301`, `location: https://harileaf.org/technology/?a=1`.

### Terraform equivalent

Cloudflare provider 4.x:

```hcl
resource "cloudflare_ruleset" "haribhari_org_redirect" {
  zone_id     = var.haribhari_org_zone_id
  name        = "Redirects"
  description = "haribhari.org to harileaf.org"
  kind        = "zone"
  phase       = "http_request_dynamic_redirect"

  rules {
    description = "haribhari.org to harileaf.org"
    enabled     = true
    expression  = "(http.host in {\"haribhari.org\" \"www.haribhari.org\"})"
    action      = "redirect"
    action_parameters {
      from_value {
        status_code           = 301
        preserve_query_string = true
        target_url {
          expression = "concat(\"https://harileaf.org\", http.request.uri.path)"
        }
      }
    }
  }
}

resource "cloudflare_record" "haribhari_org" {
  for_each = {
    apex_a    = { name = "@",   type = "A",    content = "192.0.2.1" }
    apex_aaaa = { name = "@",   type = "AAAA", content = "100::" }
    www_a     = { name = "www", type = "A",    content = "192.0.2.1" }
    www_aaaa  = { name = "www", type = "AAAA", content = "100::" }
  }
  zone_id = var.haribhari_org_zone_id
  name    = each.value.name
  type    = each.value.type
  content = each.value.content
  proxied = true
}
```

Provider 5.x uses list attributes instead of blocks: `rules = [{ ..., action_parameters = { from_value = { status_code = 301, preserve_query_string = true, target_url = { expression = "..." } } } }]`, and `cloudflare_dns_record` (with `ttl = 1`) instead of `cloudflare_record`. A zone has one ruleset per phase: if `haribhari.org` already has redirect rules, add this rule to that ruleset rather than creating a second one.
