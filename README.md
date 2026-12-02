# HariLeaf

Website for Harileaf Agri Tech LLP (harileaf.org): the company site for investors, bulk buyers and owners of farm land. Pages: the farm at Pinjal, how we farm, research and technology, bulk supply, natural farming, investors, about, registrations and contact. The shop for home buyers is haribhari.com. Astro 6 on Cloudflare Workers with KV (CMS data, admin sessions) and R2 (farm photos). Facts shown on the pages come from `src/lib/facts.ts`; change them only when the owners confirm.

The retail store moved to **haribhari.com**. Old store URLs on harileaf.org redirect there (`src/lib/legacy-redirects.ts`); see [`docs/haribhari-split.md`](docs/haribhari-split.md).

## Commands

| Command | What it does |
| :-- | :-- |
| `npm install` | Install dependencies (Node ≥ 22.12) |
| `npm run dev` | Dev server at `localhost:4321` with local KV/R2 from `wrangler.toml` |
| `npm run cms` | Keystatic editor at `localhost:4322/keystatic`: edits the JSON in `src/content/` (commit the changes). It runs in Node because `npm run dev` runs routes in workerd, which can't write the repo's files |
| `npm run build` | Production build into `dist/` (deployable config: `dist/server/wrangler.json`) |
| `npm run check` | `astro check` (types) |
| `npm test` | Vitest: admin gate and legacy-redirect rules |

Local secrets go in `.dev.vars` (git-ignored), e.g. `ADMIN_PASSPHRASE=…`. `.env.example` lists every secret.

## Admin

`/admin` edits farm photos, the bulk produce catalogue and the produce-page text (stored in KV/R2). Two gates:

1. **Cloudflare Access** (`src/middleware.ts`): create an Access application covering `harileaf.org/admin*`, `/api/auth`, `/keystatic*`, `/api/keystatic*`, `/api/photos*`, `/api/produce` and `/api/content` (the Worker only requires the Access token for writes to the last three, so public pages keep reading them — add a bypass policy for GET on those paths), then set:
   ```sh
   npx wrangler secret put CF_ACCESS_TEAM_DOMAIN   # e.g. harileaf.cloudflareaccess.com
   npx wrangler secret put CF_ACCESS_AUD
   ```
   Until both are set, admin is passphrase-only and the dashboard shows a warning. Setting only one locks admin (fails closed).
2. **Passphrase session** (`ADMIN_PASSPHRASE`, login throttled per IP in `src/lib/auth-throttle.ts`).
