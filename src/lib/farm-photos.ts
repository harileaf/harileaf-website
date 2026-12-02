/**
 * Real photos from the farm, used on the pages through <FarmPhoto name="…" />.
 *
 * The files are in public/images/farm/ as <name>-<width>.avif and <name>-<width>.webp.
 * They were cropped, lightly corrected and resized from the owners' own photos on
 * 2 December 2026. Nothing was added to a photo or removed from it.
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
    caption: 'Nursery: rice seedlings raised as mats, ready to go to the field.',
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
  'rice-harvest-reaper': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'Ripe rice panicles in the front, and behind them a worker clearing grass with a reaper',
    // The owner, 3 December 2026: the paddy is cut by hand; the reaper was used to clear grass.
    caption: 'Harvest: the paddy is cut by hand. The reaper in the photo clears grass, October 2026.',
  },
  'paddy-sheaves-stack': {
    width: 800, height: 600, widths: [480, 800],
    alt: 'Cut paddy stacked in a tall heap on a blue sheet at the edge of the field',
    caption: 'Stacking: the cut paddy is heaped before threshing.',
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
} as const satisfies Record<string, FarmPhoto>;

export type FarmPhotoName = keyof typeof FARM_PHOTOS;

/** Address of one file of a photo. */
export const farmPhotoSrc = (name: FarmPhotoName, width: number, ext: 'avif' | 'webp') =>
  `/images/farm/${name}-${width}.${ext}`;
