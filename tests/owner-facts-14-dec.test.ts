/**
 * The owner's facts of 14 December 2026: the Gujarat farm at Sankrola is active, three more
 * registrations, both company email addresses on the site, and "organic" only in the
 * "PGS-India organic certification" line. Change a line here only when he says a fact changed.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { EMAILS, FARMS_SHORT, GUJARAT_FARM_BRIEF, GUJARAT_FARM_CROPS, GUJARAT_FARM_VILLAGE, LINES } from '../src/lib/facts';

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
    // Owner, 20 Dec 2026: the home page shows both farms side by side, not Pinjal alone.
    const home = read('pages/index.astro');
    expect(home).toContain('2 farms</span>');
    expect(home).toContain('In {FARMS_SHORT}');
    expect(home).toContain('place: FARM_PLACE');
    expect(home).toContain('place: GUJARAT_FARM_PLACE');
    const inv = read('pages/investors.astro');
    expect(inv).toContain("{ name: `Farm at ${GUJARAT_FARM_BRIEF}`");
    expect(inv).not.toContain('More land in Gujarat');
    expect(read('pages/about.astro')).toContain("{ name: 'Farm (Gujarat)', value: `${GUJARAT_FARM_VILLAGE}, India` }");
    expect(read('pages/our-farm.astro')).toContain('label="Our second farm"');
  });

  it('gives Pinjal 40 cultivable acres of 60, everywhere', () => {
    expect(LINES.farm).toContain('60 acres on a registered 10-year lease, of which 40 acres are cultivable');
    const old = siteFiles.filter(({ text }) => /45 acres|45 acres cultivable/.test(text)).map(({ f }) => f);
    expect(old).toEqual([]);
    expect(readFileSync(fileURLToPath(new URL('../public/llms.txt', import.meta.url)), 'utf8')).not.toMatch(/45 acres|organic(?! certification)/);
  });

  it('shows the Sankrola net house, crops, own cows and photos', () => {
    expect(GUJARAT_FARM_CROPS).toBe('Turmeric, red chilli, groundnut, ginger, cumin, cucumber, corn, Patasha muskmelon, wheat, ragi, bajra and other millets, and leafy vegetables');
    const farm = read('pages/our-farm.astro');
    expect(farm).toContain("{ name: 'Net house', value: 'A green net house' }");
    expect(farm).toContain("{ name: 'Cows', value: 'Our own cows, for milk and hand-churned ghee' }");
    expect(farm).toMatch(/sankrolaPhotos = \['sankrola-net-house-rows', 'sankrola-drip-field', 'sankrola-red-chilli-drying', 'sankrola-power-tiller'[,\]]/);
    expect(farm).toContain("'sankrola-muskmelon-harvest', 'sankrola-muskmelon-cut'");
  });

  it('lists the three new registrations and the certificates by farm', () => {
    const reg = read('pages/registrations.astro');
    expect(reg).toContain("{ name: 'LLPIN', value: 'ACT-6090' }");
    expect(reg).toContain("{ name: 'DPIIT Startup Recognition', value: 'Certificate No. DIPP251292' }");
    expect(reg).toContain("{ name: 'Udyam (MSME) Registration', value: 'UDYAM-MH-18-0507550' }");
    expect(reg).toContain("{ name: 'PGS-India organic certification', value: 'Sankrola farm: chillies certified PGS-India Green (in conversion), certificate No. 20260123092746, valid to 23 January 2027 · Pinjal farm: application to be filed' }");
    expect(reg).toContain("{ name: 'NPOP certification', value: 'Sankrola farm: applied', status: 'applied' as const }");
    expect(reg).toContain("{ name: 'FSSAI', value: 'Sankrola farm: registered, No. 20726011000084, valid to 22 February 2027' }");
    // Pinjal produce is never called organic: no "certified" next to Pinjal.
    expect(`${reg}\n${LINES.pgs}`).not.toMatch(/Pinjal farm:? certified/i);
  });

  it('shows the WhatsApp numbers themselves on the contact page, not "first number"', () => {
    const c = read('pages/contact.astro');
    expect(c).not.toMatch(/first number|second number/);
    expect(c).toContain("{phones[i]?.shown ?? 'Open WhatsApp'}");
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

describe('owner facts, 20 December 2026', () => {
  it('gives Sankrola 7 acres, all cultivable, on a registered 10-year lease', () => {
    expect(LINES.gujarat).toContain('It is 7 acres on a registered 10-year lease, and all 7 acres are cultivable.');
    for (const f of ['pages/index.astro', 'pages/our-farm.astro', 'pages/investors.astro', 'pages/registrations.astro']) expect([f, read(f).includes('7 acres')]).toEqual([f, true]);
    expect(readFileSync(fileURLToPath(new URL('../public/llms.txt', import.meta.url)), 'utf8')).toContain('7 acres on a registered 10-year lease, all cultivable');
  });
});

describe('owner facts, 20 December 2026: Pinjal gaushalas', () => {
  it('says Pinjal has 4 gaushalas, home to 100 retired cows', () => {
    expect(LINES.farm).toContain('It has 4 gaushalas, home to 100 retired cows.');
    for (const f of ['pages/index.astro', 'pages/our-farm.astro', 'pages/investors.astro']) expect([f, read(f).includes('4 gaushalas, home to 100 retired cows')]).toEqual([f, true]);
  });
});
