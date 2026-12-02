import type { ProduceItem } from './cms-types';

/**
 * Sorts the produce catalogue into the groups shown on the Bulk Supply page.
 * The catalogue's `category` is typed by hand in the admin page, so spellings vary
 * ("Grains ", "Herb", "Vegetable"): match on the start of the word, in lower case.
 */
const GROUPS: ReadonlyArray<{ group: string; match: readonly string[] }> = [
  { group: 'Grains', match: ['grain', 'rice', 'millet', 'cereal'] },
  { group: 'Dals and pulses', match: ['dal', 'pulse', 'legume'] },
  { group: 'Fruits', match: ['fruit'] },
  { group: 'Vegetables', match: ['veg', 'herb', 'leaf'] },
  { group: 'Flowers', match: ['flower'] },
];

const OTHER = 'Other crops';

export interface ProduceGroup {
  group: string;
  items: ProduceItem[];
}

/** The catalogue as groups in a fixed order; empty groups are left out, unknown categories go last. */
export function groupProduce(items: readonly ProduceItem[]): ProduceGroup[] {
  const byGroup = new Map<string, ProduceItem[]>();
  for (const item of items) {
    const category = (item.category ?? '').trim().toLowerCase();
    const group = GROUPS.find((g) => g.match.some((m) => category.startsWith(m)))?.group ?? OTHER;
    byGroup.set(group, [...(byGroup.get(group) ?? []), item]);
  }
  return [...GROUPS.map((g) => g.group), OTHER]
    .filter((group) => byGroup.has(group))
    .map((group) => ({ group, items: byGroup.get(group)! }));
}
