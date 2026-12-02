/**
 * robots.txt as a crawler reads it. A crawler that finds its own name reads
 * only that group, so a named group that forgets a `Disallow` line opens the
 * admin pages or the API to that crawler.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const robots = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8');

/** Closed to every crawler. */
const CLOSED = ['/admin', '/keystatic', '/api/'];

/** AI search, assistant and training crawlers the owners want to welcome by name (decision of 30 Nov 2026). */
const AI_CRAWLERS = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'GoogleOther',
  'Applebot', 'Applebot-Extended',
  'Amazonbot', 'meta-externalagent', 'meta-webindexer',
  'DuckAssistBot', 'CCBot', 'Bytespider',
];

interface Group { agents: string[]; allow: string[]; disallow: string[] }

/** Groups per RFC 9309: one or more User-agent lines, then the rules that follow them. */
function parse(text: string): { groups: Group[]; sitemaps: string[] } {
  const groups: Group[] = [];
  const sitemaps: string[] = [];
  let current: Group | null = null;
  let inRules = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    const field = m[1].toLowerCase();
    const value = m[2].trim();
    if (field === 'sitemap') { sitemaps.push(value); continue; }
    if (field === 'user-agent') {
      if (!current || inRules) { current = { agents: [], allow: [], disallow: [] }; groups.push(current); inRules = false; }
      current.agents.push(value);
    } else if (current && (field === 'allow' || field === 'disallow')) {
      inRules = true;
      current[field].push(value);
    }
  }
  return { groups, sitemaps };
}

describe('robots.txt', () => {
  const { groups, sitemaps } = parse(robots);

  it('has a group for every crawler and one that names the AI crawlers', () => {
    expect(groups.map((g) => g.agents.length)).toEqual([1, AI_CRAWLERS.length]);
    expect(groups[0].agents).toEqual(['*']);
    expect([...groups[1].agents].sort()).toEqual([...AI_CRAWLERS].sort());
  });

  it('opens the site and closes the same private paths in every group', () => {
    for (const g of groups) {
      expect([g.agents[0], g.allow]).toEqual([g.agents[0], ['/']]);
      expect([g.agents[0], g.disallow]).toEqual([g.agents[0], CLOSED]);
    }
  });

  it('never closes the whole site to a crawler', () => {
    expect(groups.flatMap((g) => g.disallow)).not.toContain('/');
    expect(robots).not.toMatch(/Cloudflare Managed|Content-Signal/i);
  });

  it('does not close the old shop addresses, so a crawler can see that they forward to haribhari.com', () => {
    for (const path of ['/shop', '/rice', '/cart', '/checkout', '/order', '/turmeric', '/learn', '/recipes'])
      expect(groups.flatMap((g) => g.disallow)).not.toContain(path);
  });

  it('lists the one sitemap on the main address', () => {
    expect(sitemaps).toEqual(['https://harileaf.org/sitemap-index.xml']);
  });
});
