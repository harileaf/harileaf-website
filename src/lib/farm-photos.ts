/**
 * Real photos from the farm, used on the pages through <FarmPhoto name="…" />.
 *
 * The files are in public/images/farm/ as <name>-<width>.avif and <name>-<width>.webp.
 * They were cropped, lightly corrected and resized from the owners' own photos on
 * 2 and 3 December 2026. Nothing was added to a photo or removed from it.
 *
 * Rules for the words here (tests/farm-photos.test.ts checks them):
 *   - `alt` says what the photo shows, for people who cannot see it.
 *   - `caption` states a fact: what, where and, when we know it, the month.
 *   - No "organic" before the certificate is issued, and no praise words.
 */
export interface FarmPhoto {
  /** Size of the largest file, so the browser can keep the space before the photo loads. */
  width: number;
  height: number;
  /** Widths that exist as files, smallest first. */
  widths: readonly number[];
  alt: string;
  caption: string;
}

export const FARM_PHOTOS = {
  'rice-panicles-reaper-harvest': {
    width: 1200, height: 1500, widths: [480, 800, 1200],
    alt: 'Ripe rice panicles in the front, and behind them a worker with a reaper on the farm at Pinjal',
    caption: 'Rice harvest at Pinjal, October 2026.',
  },
  'paddy-plots-bund-monsoon': {
    width: 1600, height: 800, widths: [640, 960, 1280, 1600],
    alt: 'A grass bund runs between two flooded paddy plots towards a line of trees, under monsoon clouds, at Pinjal',
    caption: 'Paddy plots at Pinjal in the monsoon, flooded before the rice is transplanted.',
  },
  'mango-tree-orchard': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'A mango tree with a wide crown on grass in the orchard at Pinjal',
    caption: 'Mango tree in the orchard, November 2025.',
  },
  'chikoo-tree-orchard': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'A round, dense chikoo (sapota) tree in the orchard at Pinjal, under a blue sky',
    caption: 'Chikoo (sapota) tree in the orchard, November 2025.',
  },
  'methi-beds-drip': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'Long green beds of methi (fenugreek) with drip lines, between tall trees at Pinjal',
    caption: 'Methi (fenugreek) beds, watered by drip.',
  },
  'rice-seedling-mats': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'Mats of young rice seedlings, rolled with their soil, stacked in a crate',
    caption: 'Seedling mats: the seedlings are rolled with their soil, ready to go to the field.',
  },
  'rice-transplanting-monsoon': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'A row of workers transplanting rice in a flooded field at Pinjal, and a man carrying a tray of seedlings on his head',
    caption: 'Transplanting: the seedlings are set by hand in the flooded field in the monsoon.',
  },
  'paddy-field-ripening': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'Rice plants with heavy panicles turning from green to gold in the field',
    caption: 'Ripening: the panicles fill and turn from green to gold.',
  },
  // The owner, 3 December 2026: the paddy is cut by hand. He said yes to this photo on the same day.
  'paddy-cutting-by-hand': {
    width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'Two workers bend to cut ripe paddy by hand in the field at Pinjal, with the cut stubble behind them',
    caption: 'Harvest: the ripe paddy is cut by hand.',
  },
  'paddy-sheaves-stacked-dusk': {
    width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'Sheaves of cut paddy stacked on a blue sheet in the field at Pinjal, at dusk',
    caption: 'Stacking: the cut paddy is tied in sheaves and stacked before threshing.',
  },
  'paddy-threshing-by-hand': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'Workers beat bundles of cut paddy on a frame by hand, and the grain falls on a sheet below',
    caption: 'Threshing: the bundles are beaten on a frame by hand to free the grain.',
  },
  'paddy-winnowing': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'Two workers sit on a blue sheet and winnow paddy with hand trays, with a heap of clean grain in front',
    caption: 'Winnowing: the grain is cleaned of chaff with hand trays.',
  },
  'paddy-grain-close-up': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'Close view of threshed paddy, the rice grain still in its husk',
    caption: 'Paddy: the threshed grain, still in its husk.',
  },
  'drip-lines-methi-rows': {
    width: 1280, height: 720, widths: [640, 960, 1280],
    alt: 'Rows of young methi with a black drip line along each row, under tall trees at Pinjal',
    caption: 'Drip lines along rows of young methi at Pinjal, January 2026.',
  },
  'sowing-kadu-vaal-by-hand': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'A worker scatters seed by hand from a basket on a ploughed plot, and a tractor works behind him',
    caption: 'Sowing Kadu Vaal (field bean) by hand on a ploughed plot at Pinjal.',
  },
  'raw-mangoes-crate-hay': {
    width: 800, height: 800, widths: [400, 800],
    alt: 'Raw green mangoes packed in rows in a wooden crate lined with hay',
    caption: 'Mangoes from our farm, packed in hay.',
  },
  'chikoo-fruit-on-tree': {
    width: 800, height: 800, widths: [400, 800],
    alt: 'Brown chikoo fruits growing among the leaves of the tree',
    caption: 'Chikoo on the tree.',
  },
  'paddy-in-hand': {
    width: 800, height: 800, widths: [400, 800],
    alt: 'Paddy grains held in an open palm',
    caption: 'Rice, as paddy.',
  },
  'methi-bunch': {
    width: 800, height: 800, widths: [400, 800],
    alt: 'A fresh bunch of methi (fenugreek) leaves held in a hand',
    caption: 'Methi (fenugreek).',
  },
  // Added on 3 December 2026, from the owner's folder "other images".
  'paddy-plot-puddled-monsoon': {
    width: 1600, height: 800, widths: [640, 960, 1280, 1600],
    alt: 'A flooded paddy plot at Pinjal with furrows of wet mud, trees behind it and monsoon clouds above',
    caption: 'Field preparation: the plot is flooded in the monsoon and worked into soft mud.',
  },
  'rice-nursery-seedlings': {
    width: 1080, height: 810, widths: [480, 800, 1080],
    alt: 'Young rice seedlings growing as a thick green carpet beside a paved path',
    caption: 'Nursery: the rice seedlings grow close together, as a green carpet.',
  },
  'paddy-field-ripe': {
    width: 1600, height: 800, widths: [640, 960, 1280, 1600],
    alt: 'A field of ripe golden paddy at Pinjal, with tall grass and trees behind it',
    caption: 'Ripe: the field has turned golden and is ready to cut.',
  },
  'paddy-drying-in-sun': {
    width: 1280, height: 640, widths: [640, 960, 1280],
    alt: 'A worker spreads paddy grain to dry on a blue sheet in the farm yard, with a heap of straw behind',
    caption: 'Drying: the threshed paddy is spread on a sheet in the sun.',
  },
  'river-view-pinjal': {
    width: 1490, height: 745, widths: [640, 960, 1280, 1490],
    // The owner, 3 December 2026: it is the Pinjal river.
    alt: 'A bend of the Pinjal river with sandbanks and wooded hills, and cattle grazing on the near bank',
    caption: 'The Pinjal river, with cattle grazing on its bank.',
  },
  // Muskmelon sowing, December 2026. The owner, 13 December 2026: our own farm at Pinjal, the seed is
  // the Patasha hybrid variety, and the plastic mulch may be shown.
  'muskmelon-beds-power-tiller': {
    width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'A worker drives a power tiller that shapes raised beds in dry soil at Pinjal, with trees and a hill behind',
    caption: 'Bed preparation: a power tiller shapes the raised beds.',
  },
  'muskmelon-nursery-trays': {
    width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'Trays of young muskmelon seedlings laid on the ground under a green shade net at the farm nursery',
    caption: 'Nursery: Patasha hybrid muskmelon seedlings grow in trays under a shade net.',
  },
  'muskmelon-beds-mulched': {
    width: 1040, height: 780, widths: [480, 800, 1040],
    alt: 'Long rows of raised beds covered with silver plastic mulch, with planting holes, at Pinjal',
    caption: 'Planting: the beds are covered with plastic mulch, with a hole for each seedling.',
  },
  // Our farm at Sankrola, Junagadh district, Gujarat. Photos of 8 December 2026 (owner, 14 Dec 2026).
  'sankrola-net-house-rows': { width: 800, height: 600, widths: [480, 800],
    alt: 'Rows of young plants on beds covered with plastic mulch, trained up strings, inside the net house at Sankrola',
    caption: 'The net house at Sankrola: young plants on mulched beds, trained up strings.' },
  'sankrola-drip-field': { width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'A sown field with black drip lines running out from a white main pipe at Sankrola',
    caption: 'Drip lines run across a sown field.' },
  'sankrola-red-chilli-drying': { width: 800, height: 600, widths: [480, 800],
    alt: 'Heaps of red chillies spread out on sheets to dry at the Sankrola farm',
    caption: 'Red chillies spread out to dry.' },
  'sankrola-power-tiller': { width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'A power tiller standing in a freshly ploughed field at Sankrola',
    caption: 'A power tiller prepares the field.' },
  // Patasha muskmelon at Sankrola, 2025 season (owner, 18 Dec 2026: "real photos from previous year from our Sankrola farms").
  'sankrola-muskmelon-harvest': { width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'Whole muskmelons with net-patterned skin stacked among the vines, with two melons cut open to show orange flesh and seeds',
    caption: 'Patasha hybrid muskmelon at Sankrola, 2025 season.' },
  'sankrola-muskmelon-cut': { width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'A hand holds a muskmelon cut open into a star shape, with orange flesh and pale seeds, in front of whole melons',
    caption: 'A Patasha muskmelon cut open at Sankrola, 2025 season.' },
  // Wood press at Sankrola, first test batch of wood-pressed groundnut oil (owner, 20 Dec 2026). Frames from the owner's video.
  'sankrola-wood-press-loaded': { width: 800, height: 600, widths: [480, 800],
    alt: 'Red-skinned groundnut kernels heaped in the bowl of a wooden oil press around its wooden pestle',
    caption: 'Groundnuts loaded into the wooden press at Sankrola, first test batch, December 2026.' },
  'sankrola-wood-press-running': { width: 800, height: 600, widths: [480, 800],
    alt: 'The wooden pestle of the press turning through crushed groundnut paste',
    caption: 'The wooden press crushing groundnuts slowly into oil.' },
  // At the mill, 17 December 2026 (owner, 18 Dec 2026): a local mill on the Pinjal-Gharghao road near Pinjal,
  // 4 km from our village. The mill owner agreed to the photos. Photos with faces or other brands' bags were left out.
  'rice-mill-paddy-pit': { width: 1600, height: 1200, widths: [480, 800, 1200, 1600],
    alt: 'A cement pit with paddy at the bottom and a sack beside it, under the blue steel frame of a rice mill',
    caption: 'Our paddy goes into the mill through this pit.' },
  'rice-mill-machines': { width: 1600, height: 1200, widths: [480, 800, 1200, 1600],
    alt: 'Blue steel hoppers and chutes of a rice mill above belt-driven motors, with husk on the floor',
    caption: 'The mill machines. Husking takes off the husk; polishing then takes off the bran.' },
  // Owner, 18 Dec 2026: the hand with the watch holds the unpolished rice; same paddy, Kolam or Karjat 3 (which one is not yet confirmed).
  'rice-unpolished-polished': { width: 1200, height: 900, widths: [480, 800, 1200],
    alt: 'Two open hands with milled rice: on the left creamy grains with light brown streaks of bran, on the right whiter grains',
    caption: 'The same rice after milling: unpolished on the left, polished on the right.' },
} as const satisfies Record<string, FarmPhoto>;

export type FarmPhotoName = keyof typeof FARM_PHOTOS;

/** Address of one file of a photo. */
export const farmPhotoSrc = (name: FarmPhotoName, width: number, ext: 'avif' | 'webp') =>
  `/images/farm/${name}-${width}.${ext}`;
