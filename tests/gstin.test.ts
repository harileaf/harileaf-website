/**
 * The GST number of the company. The owner gave it on 3 December 2026 and asked for it on
 * the farm gate board and on both websites. It is written once, in src/lib/facts.ts.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GSTIN } from '../src/lib/facts';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

/** The last character of a GSTIN is a check character of the first 14 (base 36, weights 1 and 2). */
function checkCharacter(first14: string): string {
  const signs = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let total = 0;
  [...first14].forEach((sign, i) => {
    const product = signs.indexOf(sign) * (1 + (i % 2));
    total += Math.floor(product / 36) + (product % 36);
  });
  return signs[(36 - (total % 36)) % 36];
}

describe('GST number', () => {
  it('has the pattern of a GSTIN registered in Maharashtra (state code 27)', () => {
    expect(GSTIN).toMatch(/^27[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/);
  });

  it('has the right check character, so no character is mistyped', () => {
    expect(checkCharacter(GSTIN.slice(0, 14))).toBe(GSTIN[14]);
  });

  it('is the number printed on the farm gate board', () => {
    expect(read('print-designs/src/gstin.txt').trim()).toBe(GSTIN);
  });

  it('is shown in the footer, on the Registrations and About pages and in the company details, taken from facts.ts', () => {
    for (const page of [
      'src/components/layout/Footer.astro',
      'src/pages/registrations.astro',
      'src/pages/about.astro',
      'src/layouts/SiteLayout.astro',
    ]) {
      const text = read(page);
      expect(text, page).toContain('GSTIN');
      // No page carries its own copy of the number.
      expect(text, page).not.toContain(GSTIN);
    }
  });
});
