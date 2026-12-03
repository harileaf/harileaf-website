/**
 * The six HariBhari product cards: every card named in src/lib/product-cards.ts must have
 * its files, the sizes written there must be the real sizes, and the words must follow the
 * site rules.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { COMPANY_CARD_ORDER, MAKING_CARD_ORDER, PRODUCT_CARDS, PRODUCT_CARD_ORDER, productCardSrc, type ProductCard, type ProductCardName } from '../src/lib/product-cards';

const PUBLIC = fileURLToPath(new URL('../public', import.meta.url));
const names = Object.keys(PRODUCT_CARDS) as ProductCardName[];
const cards: Record<ProductCardName, ProductCard> = PRODUCT_CARDS;

/** Width and height of a lossy WebP file, read from its header. */
function webpSize(file: string): { width: number; height: number } {
  const b = readFileSync(file);
  expect(b.toString('ascii', 0, 4)).toBe('RIFF');
  expect(b.toString('ascii', 8, 12)).toBe('WEBP');
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  if (chunk === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  throw new Error(`${file}: WebP chunk ${chunk} is not handled`);
}

/** Every word shown for a card, as one string. */
function words(c: ProductCard): string {
  return [
    c.title, c.alt, c.caption, c.extra, c.made, c.source,
    ...c.items.flatMap((i) => [i.name, i.detail]),
    c.table?.title, c.table?.note, ...(c.table?.columns ?? []), ...(c.table?.rows.flat() ?? []),
  ].filter(Boolean).join(' | ');
}

describe('product cards', () => {
  it('lists every card once, in order', () => {
    expect([...PRODUCT_CARD_ORDER, ...COMPANY_CARD_ORDER, ...MAKING_CARD_ORDER].sort()).toEqual([...names].sort());
    expect(PRODUCT_CARD_ORDER).toHaveLength(6);
    expect(COMPANY_CARD_ORDER).toHaveLength(4);
    expect(MAKING_CARD_ORDER).toEqual(['ghee']);
  });

  it('has a file in both formats for every width, and no file the list does not name', () => {
    const expected = new Set<string>();
    for (const name of names) {
      for (const w of cards[name].widths) {
        for (const ext of ['avif', 'webp'] as const) {
          const src = productCardSrc(name, w, ext);
          expect(existsSync(PUBLIC + src), src).toBe(true);
          expected.add(src.split('/').pop()!);
        }
      }
    }
    expect(readdirSync(PUBLIC + '/images/infographics').filter((f) => !expected.has(f))).toEqual([]);
  });

  it('states the real size of each file, so the page does not jump', () => {
    for (const name of names) {
      const c = cards[name];
      expect(c.widths.at(-1), name).toBe(c.width);
      for (const w of c.widths) {
        const size = webpSize(PUBLIC + productCardSrc(name, w, 'webp'));
        expect(size.width, `${name}-${w}`).toBe(w);
        expect(Math.abs(size.height - (w * c.height) / c.width), `${name}-${w}`).toBeLessThanOrEqual(1);
      }
    }
  });

  it('keeps every file light', () => {
    for (const name of names) {
      for (const w of cards[name].widths) {
        for (const ext of ['avif', 'webp'] as const) {
          const kb = statSync(PUBLIC + productCardSrc(name, w, ext)).size / 1024;
          expect(kb, `${name}-${w}.${ext}`).toBeLessThan(130);
        }
      }
    }
  });

  it('describes each card for people who cannot see it', () => {
    for (const name of names) {
      const c = cards[name];
      expect(c.alt.length, name).toBeGreaterThanOrEqual(40);
      expect(c.alt.length, name).toBeLessThanOrEqual(190);
      expect(c.caption.endsWith('.'), name).toBe(true);
      expect(c.items.length, name).toBeGreaterThan(0);
    }
  });

  it('gives every table row one cell for each column', () => {
    for (const name of names) {
      const t = cards[name].table;
      if (!t) continue;
      for (const row of t.rows) expect(row.length, `${name}: ${row[0]}`).toBe(t.columns.length + 1);
    }
  });

  it('uses no word the site may not use', () => {
    // "organic" waits for the certificate. Praise words and health promises are never used.
    const banned = /organic|chemical[- ]free|pesticide[- ]free|premium|finest|superfood|healthy|immunity|cures?\b|detox/i;
    // Registered place names (GI) that we do not use for our produce.
    const gi = /Gir Kesar|Wada Kolam|Gholvad/i;
    for (const name of names) {
      const text = words(cards[name]);
      expect(text.match(banned)?.[0], name).toBeUndefined();
      expect(text.match(gi)?.[0], name).toBeUndefined();
    }
  });

  it('says that the nutrition figures are not tests of our own produce', () => {
    for (const name of names) {
      const c = cards[name];
      if (c.table) expect(c.source, name).toMatch(/not tests of our (batches|fruit)/);
    }
  });
});
