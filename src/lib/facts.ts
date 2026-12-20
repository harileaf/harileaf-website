/**
 * Facts the owners confirmed on 2 December 2026
 * (reports/HariLeaf website rewrite plan and confirmed facts.md).
 *
 * Pages take these sentences from here so that one fact reads the same on every
 * page. Change a fact here only when the owners confirm the change.
 *
 * Wording rules that go with these facts:
 *  - Never call Pinjal produce "organic": its PGS-India application is still to be filed. The Sankrola farm
 *    holds a PGS-India Green scope certificate for chillies only (in conversion, read 15 Dec 2026); the word
 *    "organic" stays inside the name
 *    "PGS-India organic certification" only (tests/owner-facts-14-dec.test.ts).
 *  - Do not write "tie-up" for a buyer without a signed agreement.
 *  - Do not name a farm location other than Pinjal, Wada, Palghar district, Maharashtra,
 *    and our farm at Sankrola, Gujarat (GUJARAT_FARM_PLACE below).
 *  - Do not promise yield or income.
 */

export const LEGAL_NAME = 'HariLeaf Agri Tech LLP';
/**
 * GST registration number of the company. The owner gave it on 3 December 2026 and asked for
 * it on the farm gate board and on both websites. It is the same number as on the shop's
 * Grievance page and in print-designs/src/gstin.txt (tests/gstin.test.ts checks it).
 */
export const GSTIN = '27AATFH0091H1Z5';
export const SHOP_URL = 'https://haribhari.com/';

/**
 * Brand lines (owner, 21 Dec 2026, from the Facebook cover). On the websites the first line is the
 * FSSAI-safe form chosen by the owner: the cover's "Real food ... Complete nutrition" uses "real"
 * (a Reg 4 term needing evidence) and reads as a nutrition claim. haribhari.com uses the same two lines.
 */
export const BRAND_LINE = 'Our own food. True value. Nutrition kept in.';
export const VALUE_LINE = 'Every rupee should be worthy of its nutrition.';

export const FARM_PLACE = 'Pinjal village, Wada, Palghar district, Maharashtra';
/** Office address as the owner gave it (20 Dec 2026), shown in full on both sites. */
export const OFFICE = 'HariLeaf Agri Tech LLP, 202/C/3, Dattani Nagar, S.V. Road, Kora Kendra Bus Stop, Borivali West, Mumbai 400092, Maharashtra, INDIA';

/**
 * Our farm in Gujarat. The owner gave its place on 3 December 2026. Until 13 December 2026
 * the pages called it "our partner's farm"; that day the owner confirmed it is ours now
 * ("right its ours now"), so a page calls it "our farm", never "our partner's farm". Cumin, red chilli, groundnuts and the cold-pressed oil come from it, and the ghee
 * is made there today. Turmeric and the dals are grown there and at Pinjal.
 */
export const GUJARAT_FARM_PLACE = 'Sankrola village, Bhesan taluka, Junagadh district, Gujarat';
export const GUJARAT_FARM_SHORT = 'Sankrola, Junagadh district, Gujarat';
export const GUJARAT_FARM_PIN = '362020';
// Land at Sankrola (owner, 20 Dec 2026): 7 acres, all cultivable, on a registered 10-year lease (LINES.gujarat).
export const GUJARAT_FARM_CROPS = 'Turmeric, red chilli, groundnut, ginger, cumin, cucumber, corn, Patasha muskmelon, wheat, ragi, bajra and other millets, and leafy vegetables';
export const GUJARAT_FARM_VILLAGE = 'Sankrola village, Junagadh district, Gujarat';
export const GUJARAT_FARM_BRIEF = 'Sankrola, Junagadh, Gujarat';
/** Both farms, in the same words as haribhari.com. */
export const FARMS_SHORT = 'Wada (Palghar) and Sankrola (Junagadh, Gujarat)';
/** The two company email addresses (owner, 14 Dec 2026). Both are shown on the site; the Gmail one is the inbox we track. */
export const EMAILS = ['harileafagritech@gmail.com', 'contact@harileaf.org'] as const;

export const LINES = {
  farm: 'Our farm is at Pinjal village, Wada, Palghar district, Maharashtra. It is 60 acres on a registered 10-year lease, of which 40 acres are cultivable. It has 4 gaushalas, home to 100 retired cows.',
  gujarat: 'Our second farm is at Sankrola village, Bhesan taluka, Junagadh district, Gujarat. It is 7 acres on a registered 10-year lease, and all 7 acres are cultivable. It has a green net house. We grow turmeric, red chilli, groundnut, ginger, cumin, cucumber, corn, Patasha muskmelon, wheat, ragi, bajra and other millets, and leafy vegetables there. Our own cows give milk, and we churn their curd by hand into ghee.',
  soil: 'We test our soil and plan nutrients for each crop. Our aim is produce with good nutrient, vitamin and mineral content.',
  labReports: 'Lab test reports are shared on request.',
  drip: 'We irrigate with drip. Sensors in the soil measure moisture and temperature and tell us when a plot needs water.',
  drones: 'We have used drones to spray Jeevamrut and other natural sprays.',
  water: 'Precision farming with drip irrigation can save up to 50% of water compared with flood irrigation.',
  naturalFarming: 'Two of our fruit orchards are already under natural farming, and we are moving the others to it.',
  movingToNatural: 'We are moving the farm at Pinjal to natural farming methods.',
  pgs: 'PGS-India organic certification: chillies at the Sankrola farm are certified PGS-India Green, the first year of conversion (certificate No. 20260123092746, valid to 23 January 2027). Other crops and the Pinjal farm are to follow.',
  npop: 'NPOP certification: Sankrola farm applied, approval awaited.',
  fssai: 'FSSAI: Sankrola farm registered, No. 20726011000084.',
  team: 'HariLeaf is run by five partners: four from computers and software, and an agronomist trained in natural farming.',
  buyers: 'BigBasket and Reliance Fresh buy fresh produce in Wada directly from farmers, so our farm has organised buyers close by. We have supplied them.',
  ask: 'Investment details and our pitch deck are shared on request.',
} as const;

/** Crops grown at Pinjal, in the owners' own grouping. */
export const CROP_GROUPS: ReadonlyArray<{ group: string; crops: string }> = [
  { group: 'Grains', crops: 'Rice, red rice and other rice varieties, millets and corn' },
  { group: 'Dals and pulses', crops: 'Dals and pulses, including chavli (cow pea)' },
  { group: 'Fruits', crops: 'Kesar, Alphonso, Payri, Langda, Rajapuri and Badami mangoes, chikoo, Patasha muskmelon, watermelon, dragon fruit, papaya, lemon, black jamun and laxman fruit' },
  { group: 'Vegetables', crops: 'Methi and other leafy vegetables, okra, suran and moringa' },
  { group: 'Flowers', crops: 'Roses, marigold and lilies' },
];
