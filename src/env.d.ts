/// <reference types="astro/client" />

// Cloudflare runtime types are imported as named aliases instead of being added
// globally: the global runtime types clash with the DOM types that client-side
// <script> code relies on (HTMLSelectElement, Response.json(), …).
type KVNamespace = import('@cloudflare/workers-types/latest').KVNamespace;
type R2Bucket = import('@cloudflare/workers-types/latest').R2Bucket;

interface Env {
  // Bindings (wrangler.toml)
  HARILEAF_CMS: KVNamespace;
  HARILEAF_MEDIA: R2Bucket;
  // Secrets / vars (.env.example lists every one)
  ADMIN_PASSPHRASE: string;
  CF_ACCESS_TEAM_DOMAIN?: string;
  CF_ACCESS_AUD?: string;
  /** Optional: comma-separated Access service-token client IDs allowed into admin. */
  CF_ACCESS_SERVICE_TOKEN_IDS?: string;
}

declare module 'cloudflare:workers' {
  const env: Env;
  export { env };
}

type Runtime = import('@astrojs/cloudflare').Runtime;

declare namespace App {
  interface Locals extends Runtime {
    /** Email from a verified Cloudflare Access JWT (admin routes only). */
    adminEmail?: string;
    /** False when CF_ACCESS_AUD is not configured, i.e. admin is session-only. */
    accessConfigured?: boolean;
  }
}
