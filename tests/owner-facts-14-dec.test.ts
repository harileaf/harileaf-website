/**
 * The owner's facts of 14 December 2026: the Gujarat farm at Sankrola is active, three more
 * registrations, both company email addresses on the site, and "organic" only in the
 * "PGS-India organic certification" line. Change a line here only when he says a fact changed.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { EMAILS, FARMS_SHORT, GUJARAT_FARM_BRIEF, GUJARAT_FARM_VILLAGE, LINES } from '../src/lib/facts';

const read = (rel: string): string => readFileSync(fileURLToPath(new URL(`../src/${rel}`, import.meta.url)), 'utf8');
const SRC = fileURLToPath(new URL('../src', import.meta.url));
const siteFiles = readdirSync(SRC, { recursive: true, encoding: 'utf8' })
  .filter((f) => /\.(astro|ts|json)$/.test(f) && !/^(pages[\\/](admin|api)|lib[\\/]cms)/.test(f))
  .map((f) => ({ f, text: readFileSync(`${SRC}/${f}`, 'utf8') }));

describe('owner facts, 14 December 2026', () => {
  it('names both farms in the words haribhari.com uses', () => {
    expect(FARMS_SHORT).toBe('Wada (Palghar) and Sankrola (Junagadh, Gujarat)');
    expect(GUJARAT_FARM_VILLAGE).toBe('Sankrola village, Junagadh district, Gujarat');
    expect(GUJARAT_FARM_BRIEF).toBe('Sankrola, Junagadh, Gujarat');
    expect(LINES.gujarat).not.toMatch(/process of leasing/);
  });

  it('shows the Sankrola farm on the home, investors, about and our-farm pages', () => {
    expect(read('pages/index.astro')).not.toMatch(/process of leasing land/);
    expect(read('pages/index.astro')).toContain("{ value: '2 farms', label: `In ${FARMS_SHORT}` }");
    const inv = read('pages/investors.astro');
    expect(inv).toContain("{ name: `Farm at ${GUJARAT_FARM_BRIEF}`");
    expect(inv).not.toContain('More land in Gujarat');
    expect(read('pages/about.astro')).toContain("{ name: 'Farm (Gujarat)', value: `${GUJARAT_FARM_VILLAGE}, India` }");
    expect(read('pages/our-farm.astro')).toContain('label="Our second farm"');
  });

  it('lists the three new registrations and keeps PGS-India and FSSAI as applied', () => {
    const reg = read('pages/registrations.astro');
    expect(reg).toContain("{ name: 'LLPIN', value: 'ACT-6090' }");
    expect(reg).toContain("{ name: 'DPIIT Startup Recognition', value: 'Certificate No. DIPP251292' }");
    expect(reg).toContain("{ name: 'Udyam (MSME) Registration', value: 'UDYAM-MH-18-0507550' }");
    expect(reg).toMatch(/PGS-India organic certification', value: 'Approval awaited', status: 'applied'/);
    expect(reg).toMatch(/FSSAI registration', value: 'Approval awaited', status: 'applied'/);
  });

  it('shows both company email addresses and no other', () => {
    expect([...EMAILS]).toEqual(['harileafagritech@gmail.com', 'contact@harileaf.org']);
    expect(read('content/contact-page.json')).toContain('"contact@harileaf.org"');
    expect(read('components/layout/Footer.astro')).toContain('EMAILS.map');
    const others = siteFiles.flatMap(({ f, text }) =>
      (text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g) ?? [])
        .filter((a) => !/^(harileafagritech@gmail\.com|contact@harileaf\.org)$/i.test(a) && !/@\d/.test(a))
        .map((a) => `${f}: ${a}`));
    expect(others).toEqual([]);
  });

  it('uses "organic" only in the name of the PGS-India certification', () => {
    const bad = siteFiles.flatMap(({ f, text }) =>
      text.split('\n')
        .filter((line) => /organic/i.test(line.replace(/PGS-India organic certification/g, '')))
        .filter((line) => !/^\s*(\*|\/\/|\/\*)/.test(line) && !/organicPromise/.test(line))
        .map((line) => `${f}: ${line.trim().slice(0, 100)}`));
    expect(bad).toEqual([]);
  });
});
