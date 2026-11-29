// @ts-check
import { defineConfig, sessionDrivers } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import keystatic from '@keystatic/astro';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // output: 'server' keeps Keystatic admin UI alive (SSR) while marketing pages
  // are prerendered via `export const prerender = true` in each .astro file.
  // Data reading in prerendered pages uses direct JSON imports (not createReader)
  // to avoid unenv's lack of fs.readFile during the prerender simulation.
  output: 'server',
  // The app implements its own auth (see src/lib/auth.ts) and never uses Astro's
  // native session API. Explicitly setting a driver stops the Cloudflare adapter
  // from auto-provisioning a `SESSION` KV binding we don't need.
  session: {
    driver: sessionDrivers.lruCache(),
  },
  // Adapter 13 reads bindings from wrangler.toml via @cloudflare/vite-plugin in
  // dev, so the old `platformProxy` option is gone.
  // Images: optimised at build time for prerendered pages, passed through at
  // runtime — no Cloudflare Images binding or per-request transforms.
  adapter: cloudflare({ imageService: 'compile' }),
  site: 'https://harileaf.org',
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      // Exclude CMS admin UI and API routes from the public sitemap
      filter: (page) =>
        !page.includes('/keystatic') &&
        !page.includes('/api/') &&
        !page.includes('/admin'),
    }),
    keystatic(),
  ],
  vite: {
    optimizeDeps: {
      exclude: ['@keystatic/astro', '@keystatic/core'],
    },
  },
});
