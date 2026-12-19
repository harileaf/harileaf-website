/**
 * The HariBhari cards (infographics): six product cards, four company cards (objective, vision,
 * approach, practice) and one making card (bilona ghee). They are shown through <ProductRangeCard name="…" />.
 *
 * The pictures are in public/images/infographics/ as <file>-<width>.avif and <file>-<width>.webp.
 * The owners made the cards on 30 November 2026. Search engines and screen readers cannot read
 * words inside a picture, so every word on a card is repeated here and shown as text under it.
 *
 * Rules for the words (tests/product-cards.test.ts checks them):
 *   - The text is the text on the card. Change both together.
 *   - No "organic" before the certificate is issued, no praise words, no health promises.
 *   - Nutrition figures are standard reference values, not tests of our batches. Say so.
 */

/** "now": in stock on the date of the cards. "season": sold only in season. "coming": not on sale yet. */
export type CardStatus = 'now' | 'season' | 'coming';

export interface CardItem {
  name: string;
  detail?: string;
  status?: CardStatus;
}

export interface CardTable {
  /** Heading of the table, e.g. "In 100 g of raw rice". */
  title: string;
  columns: readonly string[];
  /** First cell is the nutrient with its unit; the rest follow `columns`. */
  rows: readonly (readonly string[])[];
  note: string;
}

export interface ProductCard {
  file: string;
  width: number;
  height: number;
  widths: readonly number[];
  title: string;
  alt: string;
  caption: string;
  items: readonly CardItem[];
  /** A line under the list, as on the card. */
  extra?: string;
  table?: CardTable;
  /** The "How it is made" line on the card. */
  made?: string;
  /** Where the figures come from. */
  source?: string;
}

/** The date the cards were made. Stock on the cards is the stock on this date. */
export const CARDS_DATE = '20 December 2026';

export const STATUS_LABEL: Readonly<Record<CardStatus, string>> = {
  now: 'In stock',
  season: 'In season only',
  coming: 'Coming',
};

const size = { width: 1080, height: 1350, widths: [540, 1080] } as const;
const IFCT = 'Figures are from the Indian Food Composition Tables 2017 (ICMR-NIN).';

export const PRODUCT_CARDS = {
  range: {
    ...size,
    file: 'haribhari-product-range',
    title: 'What we sell',
    alt: 'HariBhari product range card: edible oils and oilseeds, rice and grains, dals and pulses, spices and masalas, and seasonal fruits',
    caption: 'The five groups of food sold by HariBhari.',
    items: [
      { name: 'Edible oils and oilseeds', detail: 'Groundnut oil, cold-pressed, and wood-pressed to order. Raw Girnar 4 groundnuts.' },
      { name: 'Rice and grains', detail: 'Karjat 3, Kolam rice from Wada, red rice, Indrayani and Suvarna.' },
      { name: 'Dals and pulses', detail: 'Urad dal, tur dal, moong dal and masoor dal.' },
      { name: 'Spices and masalas', detail: 'Turmeric powder and whole turmeric, cumin powder, red chilli powder.' },
      { name: 'Seasonal fruits', detail: 'Kesar, Alphonso, Paayri, Bitki, Badami and Rajapuri mangoes. Chikoo and muskmelon.' },
    ],
    extra: 'Some products are on sale now and others are coming. Fruit is sold only in season.',
  },
  oils: {
    ...size,
    file: 'haribhari-edible-oils-oilseeds',
    title: 'Edible oils and oilseeds',
    alt: 'HariBhari card for edible oils and oilseeds: cold-pressed and wood-pressed groundnut oil and raw Girnar 4 groundnuts, with a nutrition table for 100 g',
    caption: 'Groundnut oil and raw Girnar 4 groundnuts.',
    items: [
      { name: 'Groundnut oil, cold-pressed', detail: '1 L bottle; 5 L, 10 L and 15 L tins', status: 'now' },
      { name: 'Groundnut oil, wood-pressed', detail: 'Made when you ask for it', status: 'coming' },
      { name: 'Raw groundnuts', detail: 'Girnar 4 variety, 200 kg this season', status: 'now' },
    ],
    table: {
      title: 'In 100 g',
      columns: ['Raw groundnuts', 'Groundnut oil'],
      rows: [
        ['Protein', '23.6 g', '0 g'],
        ['Total fat', '39.6 g', '100 g'],
        ['of which monounsaturated', '18.3 g', '53.9 g'],
        ['Dietary fibre', '10.4 g', '0 g'],
        ['Magnesium', '197 mg', '0 mg'],
      ],
      note: 'Raw groundnuts are about 24% protein and 40% fat.',
    },
    made: "The oil is pressed cold from Girnar 4 groundnuts. Girnar 4 is a high-oleic variety bred by ICAR's groundnut research centre at Junagadh.",
    source: `${IFCT} They are for ordinary groundnut and its oil, not tests of our batches. Contains peanuts.`,
  },
  rice: {
    ...size,
    file: 'haribhari-rice-grains',
    title: 'Rice and grains',
    alt: 'HariBhari card for rice and grains: Karjat 3 rice, Kolam rice from Wada, red rice, Indrayani and Suvarna rice, unpolished and polished, with a nutrition table for 100 g of raw rice',
    caption: 'Karjat 3, Kolam, red, Indrayani and Suvarna rice: cut by hand, dried in the sun and milled once.',
    items: [
      { name: 'Karjat 3 rice', detail: 'Unpolished and polished. 1 kg to 20 kg', status: 'now' },
      { name: 'Kolam rice from Wada', detail: 'Unpolished and polished. 1 kg to 20 kg', status: 'now' },
      { name: 'Red rice', detail: 'Unpolished and polished. 1 kg to 20 kg', status: 'now' },
      { name: 'Indrayani rice, Suvarna rice', status: 'now' },
    ],
    table: {
      title: 'In 100 g of raw rice',
      columns: ['Bran left on', 'Milled white'],
      rows: [
        ['Energy', '354 kcal', '356 kcal'],
        ['Protein', '9.2 g', '7.9 g'],
        ['Dietary fibre', '4.4 g', '2.8 g'],
        ['Magnesium', '94 mg', '19 mg'],
        ['Niacin (vitamin B3)', '3.4 mg', '1.7 mg'],
      ],
      note: 'Rice with the bran left on has more fibre, magnesium and B vitamins.',
    },
    made: 'All our rice is cut by hand, dried in the sun and milled once. Our polished rice is then polished at a local mill on the Pinjal-Gharghao road near Pinjal, 4 km from our village.',
    source: `${IFCT} The tables list rice by milling, not by variety. They are not tests of our batches.`,
  },
  dals: {
    ...size,
    file: 'haribhari-dals-pulses',
    title: 'Dals and pulses',
    alt: 'HariBhari card for dals and pulses: urad, tur, moong and masoor dal, with a nutrition table for 100 g of raw dal',
    caption: 'Urad, tur, moong and masoor dal.',
    items: [
      { name: 'Urad dal', detail: 'Black gram', status: 'now' },
      { name: 'Tur dal', detail: 'Pigeon pea', status: 'now' },
      { name: 'Moong dal', detail: 'Green gram', status: 'now' },
      { name: 'Masoor dal', detail: 'Red lentil', status: 'now' },
    ],
    table: {
      title: 'In 100 g of raw dal',
      columns: ['Urad', 'Tur', 'Moong', 'Masoor'],
      rows: [
        ['Protein (g)', '23.1', '21.7', '23.9', '24.4'],
        ['Dietary fibre (g)', '11.9', '9.1', '9.4', '10.4'],
        ['Iron (mg)', '4.7', '3.9', '3.9', '7.1'],
        ['Potassium (mg)', '1,157', '1,395', '1,268', '786'],
        ['Folate (µg)', '89', '108', '92', '50'],
      ],
      note: 'Each dal has 22 to 24 g of protein and 9 to 12 g of fibre in 100 g.',
    },
    made: 'Harvested, cleaned and packed. Each product page names where the dal was grown.',
    source: `${IFCT} They are for split dal, not tests of our batches.`,
  },
  spices: {
    ...size,
    file: 'haribhari-spices-masalas',
    title: 'Spices and masalas',
    alt: 'HariBhari card for spices and masalas: turmeric powder, whole turmeric fingers, cumin powder and red chilli powder, with a nutrition table for 100 g',
    caption: 'Turmeric: boiled, dried in the sun and ground slowly on a stone chakki.',
    items: [
      { name: 'Turmeric powder', detail: 'Salem variety. 100 g, 250 g, 500 g and 1 kg', status: 'now' },
      { name: 'Whole turmeric fingers', detail: 'Email us to order for now', status: 'coming' },
      { name: 'Cumin powder', status: 'coming' },
      { name: 'Red chilli powder', status: 'now' },
    ],
    extra: 'Planned for later: black pepper, hing, elaichi, dalchini, lavang, dhania, saunf, methi, rai, ajwain, tej patta, jaiphal, sonth and chakra phool.',
    table: {
      title: 'In 100 g',
      columns: ['Turmeric', 'Cumin', 'Red chilli'],
      rows: [
        ['Dietary fibre (g)', '21.4', '30.4', '31.1'],
        ['Iron (mg)', '46.1', '20.6', '6.2'],
        ['Calcium (mg)', '122', '878', '100'],
        ['Potassium (mg)', '2,374', '1,886', '2,245'],
      ],
      note: 'A dish uses only a few grams, so one serving gives a small part of this.',
    },
    made: 'Turmeric is boiled, dried in the sun and ground slowly on a stone chakki in small lots.',
    source: `${IFCT} They are not tests of our batches.`,
  },
  fruits: {
    ...size,
    file: 'haribhari-seasonal-fruits',
    title: 'Seasonal fruits',
    alt: 'HariBhari card for seasonal fruits: Kesar, Alphonso, Paayri, Bitki, Badami and Rajapuri mangoes, chikoo and muskmelon, with a nutrition table for 100 g of ripe fruit',
    caption: 'Mangoes, chikoo and muskmelon, sold only in season.',
    items: [
      { name: 'Kesar mango', detail: '350 trees at our farm in Wada', status: 'season' },
      { name: 'Chikoo (sapota)', detail: 'More than 250 trees in Wada', status: 'season' },
      { name: 'Alphonso mango', detail: 'Ratnagiri and Wada', status: 'season' },
      { name: 'Paayri mango', detail: 'Ratnagiri and Wada', status: 'season' },
      { name: 'Bitki mango', detail: 'Ratnagiri', status: 'season' },
      { name: 'Badami mango', status: 'season' },
      { name: 'Rajapuri mango', detail: 'For pickles', status: 'season' },
      { name: 'Muskmelon', detail: 'Kharbuja', status: 'coming' },
    ],
    table: {
      title: 'In 100 g of ripe fruit',
      columns: ['Kesar mango', 'Chikoo', 'Muskmelon'],
      rows: [
        ['Energy (kcal)', '55', '73', '23'],
        ['Dietary fibre (g)', '2.0', '9.6', '1.5'],
        ['Vitamin C (mg)', '29', '21', '23'],
        ['Beta-carotene (µg)', '1,264', '81', '771'],
      ],
      note: 'Ripe mango is about 85% water. Chikoo has nearly 10 g of fibre in 100 g.',
    },
    made: 'Kesar mangoes are picked by hand and ripened in hay, without carbide.',
    source: `${IFCT} Muskmelon is the orange-fleshed kind. They are not tests of our fruit.`,
  },
  // The four company cards, made on 3 December 2026. The words are the owners' own statements
  // of that day, put in plain English without changing their meaning, and steps they have confirmed.
  // `caption` is the statement of the card.
  objective: {
    ...size,
    file: 'haribhari-our-objective',
    title: 'Our objective',
    alt: 'HariBhari card, our objective: to produce food with a high content of nutrients and vitamins',
    caption: 'To produce food with a high content of nutrients and vitamins.',
    items: [
      { name: 'On the farm', detail: 'We test the soil and plan the nutrients for each crop.' },
      { name: 'After the harvest', detail: 'We process the food so that its nutrients and vitamins are not destroyed.' },
    ],
    extra: 'We state our own nutrient figures only from a lab report.',
  },
  vision: {
    ...size,
    file: 'haribhari-our-vision',
    title: 'Our vision',
    alt: 'HariBhari card, our vision: as a consumer, you pay for nutrients. We measure value by the nutrients in each gram of food, for each rupee you pay',
    caption: 'As a consumer, you pay for nutrients.',
    items: [{ name: 'How we measure value', detail: 'By the nutrients in each gram of food, for each rupee you pay.' }],
  },
  approach: {
    ...size,
    file: 'haribhari-our-approach',
    title: 'Our approach',
    alt: 'HariBhari card, our approach: we follow the old methods, not regular commercial processing',
    caption: 'We follow the old methods, not regular commercial processing.',
    items: [
      { name: 'Why', detail: 'Regular commercial processing can destroy nutrients and vitamins in food.' },
      { name: 'What we do instead', detail: 'We grind spices on stone, press oil cold and churn ghee by hand, in small lots.' },
    ],
  },
  practice: {
    ...size,
    file: 'haribhari-our-practice',
    title: 'Our practice',
    alt: 'HariBhari card, our practice: what we do for soil, rice, turmeric, groundnut oil, ghee and mangoes',
    caption: 'What we do on the farm and after the harvest.',
    items: [
      { name: 'Soil', detail: 'Tested. Nutrients are planned for each crop.' },
      { name: 'Rice', detail: 'Cut by hand, dried in the sun, milled once.' },
      { name: 'Turmeric', detail: 'Boiled, dried in the sun, ground slowly on a stone chakki.' },
      { name: 'Groundnut oil', detail: 'Pressed cold. Not refined.' },
      { name: 'Ghee', detail: 'Curd set in a clay pot. Churned by hand by the bilona method.' },
      { name: 'Mangoes', detail: 'Picked by hand and ripened in hay, without carbide.' },
    ],
  },
  // The making card, made on 3 December 2026 from the owner's answers of that day.
  // It says where the ghee is made today. Change the card when ghee is also made at Pinjal.
  ghee: {
    ...size,
    file: 'haribhari-bilona-ghee',
    title: 'Bilona ghee',
    alt: 'HariBhari card, bilona ghee in six steps: milk of Gir cows boiled and cooled, set to curd overnight in a clay pot, churned by hand, and the butter heated over a fire of dried cow dung cakes',
    caption: 'How we make it, from the milk of Gir cows.',
    items: [
      { name: 'The milk', detail: 'Whole milk of Gir cows is boiled, then cooled to lukewarm, about 38 to 42 °C.' },
      { name: 'The starter', detail: "A little of the previous day's curd (melvan) is mixed in: 1 to 2 teaspoons a litre." },
      { name: 'Set in a clay pot', detail: 'The milk sets overnight in an unglazed clay pot (matka), for 8 to 12 hours.' },
      { name: 'Churned by hand', detail: 'Before sunrise, the curd is churned with a wooden ravai until the butter comes out.' },
      { name: 'Heated slowly', detail: 'The butter is heated in a clay pot, over a fire of dried cow dung cakes, until it becomes ghee.' },
      { name: 'Packed in jars and tins', detail: '500 ml and 1 L jars; 5 L, 10 L and 15 L tins (dabbas).' },
    ],
    extra: "Made on our farm at Sankrola, Junagadh district, Gujarat.",
  },
} as const satisfies Record<string, ProductCard>;

export type ProductCardName = keyof typeof PRODUCT_CARDS;

/** The product cards in the order they are numbered: the range first, then 1 to 5. */
export const PRODUCT_CARD_ORDER: readonly ProductCardName[] = ['range', 'oils', 'rice', 'dals', 'spices', 'fruits'];

/** The company cards, in the order a reader should meet them. */
export const COMPANY_CARD_ORDER: readonly ProductCardName[] = ['objective', 'vision', 'approach', 'practice'];

/** The making cards: how one food is made, step by step. */
export const MAKING_CARD_ORDER: readonly ProductCardName[] = ['ghee'];

/** Address of one file of a card. */
export function productCardSrc(name: ProductCardName, width: number, ext: 'avif' | 'webp'): string {
  return `/images/infographics/${PRODUCT_CARDS[name].file}-${width}.${ext}`;
}
