/**
 * Our partner's farm in Gujarat. The owner gave its place on 3 December 2026:
 * Sankrola village, Bhesan taluka, Junagadh district, Gujarat, PIN 362020.
 * The land belongs to a partner and its lease to the company is in progress,
 * so a page calls it "our partner's farm" and takes the place from src/lib/facts.ts.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { FARM_PLACE, PARTNER_FARM_PIN, PARTNER_FARM_PLACE, PARTNER_FARM_SHORT } from '../src/lib/facts';

const PAGES = fileURLToPath(new URL('../src/pages', import.meta.url));
const pages = readdirSync(PAGES, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.astro'))
  .map((file) => ({ file, text: readFileSync(`${PAGES}/${file}`, 'utf8') }));

describe("our partner's farm in Gujarat", () => {
  it('has one place: village, taluka, district, state and PIN', () => {
    expect(PARTNER_FARM_PLACE).toBe('Sankrola village, Bhesan taluka, Junagadh district, Gujarat');
    expect(PARTNER_FARM_SHORT).toBe('Sankrola, Junagadh district, Gujarat');
    expect(PARTNER_FARM_PIN).toMatch(/^3620\d\d$/);
    expect(FARM_PLACE).not.toContain('Gujarat');
  });

  it('is named on the pages through the shared fact, not typed again', () => {
    expect(pages.length).toBeGreaterThan(8);
    const typed = pages.filter(({ text }) => /Sankrola|Bhesan/.test(text)).map(({ file }) => file);
    expect(typed).toEqual([]);
    const users = pages.filter(({ text }) => /\{PARTNER_FARM_(PLACE|SHORT)\}/.test(text)).map(({ file }) => file);
    expect(users.sort()).toEqual(['how-we-farm.astro', 'produce.astro']);
  });

  it("is always called our partner's farm", () => {
    const wrong = pages
      .filter(({ text }) => /(?<!partner's farm at \$?)\{PARTNER_FARM_(PLACE|SHORT)\}/.test(text) || /(?<!partner's )farms? in Gujarat/.test(text))
      .map(({ file }) => file);
    expect(wrong).toEqual([]);
  });
});
