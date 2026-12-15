/**
 * The Sankrola certificates as they really are (read from the certificates on 15 Dec 2026):
 * PGS-India scope certificate 20260123092746 is "PGS Green 1" (in conversion) for chillies only,
 * valid to 23 Jan 2027; FSSAI registration 20726011000084. No page may say the farm is certified
 * organic, and the numbers must match the certificates.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { LINES } from '../src/lib/facts';

const read = (rel: string): string => readFileSync(fileURLToPath(new URL(`../src/${rel}`, import.meta.url)), 'utf8');
const pages = ['pages/index.astro', 'pages/investors.astro', 'pages/registrations.astro', 'pages/how-we-farm.astro', 'pages/produce.astro', 'lib/facts.ts'];

describe('Sankrola certificates', () => {
  it('names the PGS-India Green status, the crop and the certificate number', () => {
    expect(LINES.pgs).toContain('chillies at the Sankrola farm are certified PGS-India Green');
    expect(LINES.pgs).toContain('20260123092746');
    expect(LINES.pgs).toContain('23 January 2027');
  });

  it('gives the FSSAI registration number', () => {
    expect(LINES.fssai).toBe('FSSAI: Sankrola farm registered, No. 20726011000084.');
    expect(read('pages/registrations.astro')).toContain('20726011000084');
    expect(read('pages/investors.astro')).toContain('20726011000084');
  });

  it('never says the Sankrola farm is certified organic or calls a row plainly "Certified"', () => {
    for (const p of pages) {
      const text = read(p);
      expect([p, /Sankrola farm:? certified[;.'·]/i.test(text)]).toEqual([p, false]);
      expect([p, /value: 'Certified'/.test(text)]).toEqual([p, false]);
      expect([p, /certified organic/i.test(text)]).toEqual([p, false]);
    }
  });
});
