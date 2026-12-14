/**
 * The partners page (owner, 14 and 15 Dec 2026): five named partners, no photos, no private
 * contact details, LinkedIn only where the owner gave a link, and the old "team on request"
 * line gone from the site.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { LINES } from '../src/lib/facts';
import { PARTNERS, PARTNERS_BELIEFS, PARTNERS_STORY } from '../src/lib/partners';

const read = (rel: string): string => readFileSync(fileURLToPath(new URL(`../src/${rel}`, import.meta.url)), 'utf8');
const page = read('pages/partners.astro');
const allText = [page, read('lib/partners.ts')].join('\n');

describe('partners page', () => {
  it('names the five partners in order', () => {
    expect(PARTNERS.map((p) => p.name)).toEqual(['Ankur Parikh', 'Kashyap Thakkar', 'Nishit Shah', 'Saubhagyachand Shah', 'Sujal Chauhan']);
  });

  it('links LinkedIn only for the partners who gave a link', () => {
    expect(PARTNERS.filter((p) => p.linkedin).map((p) => p.name)).toEqual(['Ankur Parikh', 'Kashyap Thakkar', 'Sujal Chauhan']);
    for (const p of PARTNERS) if (p.linkedin) expect(p.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[a-z0-9-]+\/$/);
  });

  it('shows no photos and no private contact details', () => {
    expect(page).not.toMatch(/<img|FarmPhoto|<picture/);
    expect(allText).not.toMatch(/@|\+91|\d{10}|tradevectors\.com/i);
  });

  it('makes no claim the owner has ruled out', () => {
    const words = [allText, PARTNERS_STORY, ...PARTNERS_BELIEFS].join('\n');
    expect(words).not.toMatch(/organic|chemical|vitamin|pure|guarantee|profit|return/i);
  });

  it('replaces the "team on request" line everywhere', () => {
    expect(LINES.team).not.toMatch(/on request|experienced/);
    expect(read('pages/natural-farming.astro')).not.toContain('team on request');
    for (const p of ['pages/about.astro', 'pages/how-we-farm.astro', 'pages/investors.astro', 'components/layout/Footer.astro']) expect(read(p)).toContain('/partners/');
  });
});
