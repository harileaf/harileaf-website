/**
 * Our farm in Gujarat. The owner gave its place on 3 December 2026:
 * Sankrola village, Bhesan taluka, Junagadh district, Gujarat, PIN 362020.
 * On 13 December 2026 he confirmed it is ours now ("right its ours now"), so a page
 * calls it "our farm", never "our partner's farm", and takes the place from src/lib/facts.ts.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { FARM_PLACE, GUJARAT_FARM_PIN, GUJARAT_FARM_PLACE, GUJARAT_FARM_SHORT } from '../src/lib/facts';

const PAGES = fileURLToPath(new URL('../src/pages', import.meta.url));
const pages = readdirSync(PAGES, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.astro'))
  .map((file) => ({ file, text: readFileSync(`${PAGES}/${file}`, 'utf8') }));

describe('our farm in Gujarat', () => {
  it('has one place: village, taluka, district, state and PIN', () => {
    expect(GUJARAT_FARM_PLACE).toBe('Sankrola village, Bhesan taluka, Junagadh district, Gujarat');
    expect(GUJARAT_FARM_SHORT).toBe('Sankrola, Junagadh district, Gujarat');
    expect(GUJARAT_FARM_PIN).toMatch(/^3620\d\d$/);
    expect(FARM_PLACE).not.toContain('Gujarat');
  });

  it('is named on the pages through the shared fact, not typed again', () => {
    expect(pages.length).toBeGreaterThan(8);
    const typed = pages.filter(({ text }) => /Sankrola village|Bhesan|Junagadh district/.test(text)).map(({ file }) => file);
    expect(typed).toEqual([]);
    const users = pages.filter(({ text }) => /\{GUJARAT_FARM_(PLACE|SHORT)\}/.test(text)).map(({ file }) => file);
    expect(users.sort()).toEqual(['contact.astro', 'how-we-farm.astro', 'our-farm.astro', 'produce.astro']);
  });

  it("is called our farm, never our partner's farm (owner, 13 Dec 2026)", () => {
    const wrong = pages.filter(({ text }) => /partner['’]s farm/i.test(text)).map(({ file }) => file);
    expect(wrong).toEqual([]);
    const cards = readFileSync(fileURLToPath(new URL('../src/lib/product-cards.ts', import.meta.url)), 'utf8');
    expect(cards).not.toMatch(/partner['’]s farm/i);
    expect(cards).toContain('Made on our farm at Sankrola, Junagadh district, Gujarat.');
  });
});

// What the owner told us on 3 December 2026. Change a line here only when he says the fact has changed.
describe('where turmeric and ghee come from', () => {
  const page = (file: string): string => {
    const found = pages.find((p) => p.file === file);
    if (!found) throw new Error(`there is no page ${file}`);
    return found.text.replace(/\r\n/g, '\n');
  };

  it('says turmeric is grown on both farms and is not a crop that is only sown', () => {
    expect(page('how-we-farm.astro')).toContain("It is grown on both our farms: at Pinjal and at {GUJARAT_FARM_PLACE}");
    expect(page('produce.astro')).toContain('The turmeric is grown there and on our farm at Pinjal.');
    for (const file of ['how-we-farm.astro', 'produce.astro']) expect(page(file), file).not.toMatch(/sown turmeric/i);
  });

  it('says the ghee is made on our farm in Gujarat today, and at Pinjal only as a plan', () => {
    const text = page('how-we-farm.astro');
    expect(text).toContain("Today it is made on our farm at {GUJARAT_FARM_SHORT}, from the milk of our own Gir cows there.");
    // The Sankrola cows are our own (owner, 20 Dec 2026). Ghee at Pinjal has not started: only the plan line names Pinjal's cows.
    const ours = text.split('\n').filter((line) => /\bour (Gir|desi) cows/i.test(line));
    expect(ours).toHaveLength(1);
    expect(ours[0]).toMatch(/We expect to start making ghee at Pinjal/);
  });
});
