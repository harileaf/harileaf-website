// Turns infographic.html into PNG files.
// Run from the repository folder:  node "reports/HariBhari infographic/render.mjs"
// To draw only the four company cards (objective, vision, approach, practice) and the ghee card, add the word: company
// It needs the internet once, to load the Manrope font.
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { mkdirSync } from 'node:fs';

const dir = dirname(fileURLToPath(import.meta.url));
const page_url = pathToFileURL(join(dir, 'infographic.html')).href;
const names = ['0-product-range', '1-oils-oilseeds', '2-rice-grains', '3-dals-pulses', '4-spices-masalas', '5-seasonal-fruits',
  '6-our-objective', '7-our-vision', '8-our-approach', '9-our-practice', '10-bilona-ghee'];
// Cards 6 to 9 are the company cards. Card 10 tells how the bilona ghee is made.
const companyOnly = process.argv[2] === 'company';

let browser;
try { browser = await chromium.launch(); }
catch { browser = await chromium.launch({ channel: 'chrome' }); }
const page = await browser.newPage({ viewport: { width: 1400, height: 1500 }, deviceScaleFactor: 1 });

async function open(query) {
  await page.goto(page_url + query, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const font = await page.evaluate(() => document.fonts.check('800 40px Manrope'));
  if (!font) console.warn('Manrope did not load; the cards will use a fallback font.');
}

// Reports any card whose content is taller than the card, so cut-off text is caught.
async function checkFit() {
  const bad = await page.evaluate(() => [...document.querySelectorAll('section.card')]
    .filter((c) => c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1)
    .map((c) => `${c.id}: content ${c.scrollWidth}x${c.scrollHeight}, card ${c.clientWidth}x${c.clientHeight}`));
  if (bad.length) console.warn('Does not fit:\n  ' + bad.join('\n  '));
  return bad.length === 0;
}

await open('');
const fits = await checkFit();
for (let i = companyOnly ? 6 : 0; i < names.length; i++) {
  await page.locator(`#card-${i}`).screenshot({ path: join(dir, `haribhari-${names[i]}.png`) });
}

if (companyOnly) {
  await browser.close();
  console.log(fits ? 'Done. All cards fit.' : 'Done, with cards that do not fit (see above).');
  process.exit(0);
}

await open('?organic=1');
mkdirSync(join(dir, 'organic-version'), { recursive: true });
await page.locator('#card-0').screenshot({ path: join(dir, 'organic-version', 'haribhari-0-product-range-organic.png') });
await page.locator('#card-3').screenshot({ path: join(dir, 'organic-version', 'haribhari-3-organic-dals-pulses.png') });

await page.setViewportSize({ width: 3240, height: 2700 });
await open('?sheet=1');
await page.locator('main.deck').screenshot({ path: join(dir, 'haribhari-product-range-sheet.png') });

await browser.close();
console.log(fits ? 'Done. All cards fit.' : 'Done, with cards that do not fit (see above).');
