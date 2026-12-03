/**
 * The farm photos: every photo named in src/lib/farm-photos.ts must have its files,
 * the sizes written there must be the real sizes, and the words must follow the site rules.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { FARM_PHOTOS, farmPhotoSrc, type FarmPhotoName } from '../src/lib/farm-photos';

const PUBLIC = fileURLToPath(new URL('../public', import.meta.url));
const names = Object.keys(FARM_PHOTOS) as FarmPhotoName[];

/** Width and height of a WebP file, read from its header (the files are lossy "VP8 " WebP). */
function webpSize(file: string): { width: number; height: number } {
  const b = readFileSync(file);
  expect(b.toString('ascii', 0, 4)).toBe('RIFF');
  expect(b.toString('ascii', 8, 12)).toBe('WEBP');
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  if (chunk === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  throw new Error(`${file}: WebP chunk ${chunk} is not handled`);
}

describe('farm photos', () => {
  it('has a file in both formats for every width', () => {
    const missing: string[] = [];
    for (const name of names) {
      for (const w of FARM_PHOTOS[name].widths) {
        for (const ext of ['avif', 'webp'] as const) {
          const src = farmPhotoSrc(name, w, ext);
          if (!existsSync(PUBLIC + src)) missing.push(src);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('has no file that the list does not name', () => {
    const expected = new Set(
      names.flatMap((n) => FARM_PHOTOS[n].widths.flatMap((w) => [`${n}-${w}.avif`, `${n}-${w}.webp`])),
    );
    expect(readdirSync(PUBLIC + '/images/farm').filter((f) => !expected.has(f))).toEqual([]);
  });

  it('states the real size of each file, so the page does not jump', () => {
    for (const name of names) {
      const p = FARM_PHOTOS[name];
      expect(p.widths.at(-1), name).toBe(p.width);
      expect([...p.widths], name).toEqual([...p.widths].sort((a, b) => a - b));
      for (const w of p.widths) {
        const size = webpSize(PUBLIC + farmPhotoSrc(name, w, 'webp'));
        expect(size.width, `${name}-${w}`).toBe(w);
        // Same shape at every width, within one pixel of rounding.
        expect(Math.abs(size.height - (w * p.height) / p.width), `${name}-${w}`).toBeLessThanOrEqual(1);
      }
    }
  });

  it('keeps every file light', () => {
    for (const name of names) {
      for (const w of FARM_PHOTOS[name].widths) {
        const kb = readFileSync(PUBLIC + farmPhotoSrc(name, w, 'avif')).length / 1024;
        expect(kb, `${name}-${w}.avif is ${Math.round(kb)} KB`).toBeLessThan(260);
      }
    }
  });

  it('describes each photo, and states facts in the caption', () => {
    for (const name of names) {
      const { alt, caption } = FARM_PHOTOS[name];
      expect(alt.length, `${name} alt`).toBeGreaterThanOrEqual(25);
      expect(alt.length, `${name} alt`).toBeLessThanOrEqual(140);
      expect(alt, `${name} alt`).not.toMatch(/^(photo|image|picture) of/i);
      expect(caption.length, `${name} caption`).toBeGreaterThan(5);
      expect(caption, `${name} caption`).toMatch(/\.$/);
    }
  });

  it('keeps the space of every photo before it loads', () => {
    // "aspect-auto" cancels the shape the browser takes from width and height, so the page would jump.
    const pages = fileURLToPath(new URL('../src', import.meta.url));
    const astro = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? astro(`${dir}/${e.name}`) : e.name.endsWith('.astro') ? [`${dir}/${e.name}`] : [],
      );
    const bad = astro(pages).filter((f) => /aspect-auto/.test(readFileSync(f, 'utf8')));
    expect(bad).toEqual([]);
  });

  it('uses no word the site may not use yet', () => {
    // "Organic" waits for the certificate. Mangoes get a micronutrient spray, so no "chemical-free" either.
    const banned = /organic|chemical[- ]free|pesticide[- ]free|natural(ly)? grown|premium|finest|best|pure|healthy|superfood/i;
    for (const name of names) {
      const { alt, caption } = FARM_PHOTOS[name];
      expect(`${alt} ${caption}`, name).not.toMatch(banned);
    }
  });
});
