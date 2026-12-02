import { describe, expect, it } from 'vitest';
import { groupProduce } from '../src/lib/produce-groups';
import { DEFAULT_PRODUCE } from '../src/lib/cms';

const item = (name: string, category: string) => ({ emoji: '', name, category, seasonal: false });

describe('groupProduce', () => {
  it('puts categories typed by hand into the right group, in a fixed order', () => {
    const groups = groupProduce([
      item('Roses', 'Flower'),
      item('Methi', 'Herb'),
      item('Rice', 'Grains '),
      item('Okra', 'Vegetable'),
      item('Chikoo', 'fruit'),
      item('Tur dal', 'Dals and pulses'),
    ]);
    expect(groups.map((g) => g.group)).toEqual(['Grains', 'Dals and pulses', 'Fruits', 'Vegetables', 'Flowers']);
    expect(groups[3].items.map((i) => i.name)).toEqual(['Methi', 'Okra']);
  });

  it('keeps an unknown category, last', () => {
    const groups = groupProduce([item('Honey', 'Bee products'), item('Rice', 'Grain')]);
    expect(groups.map((g) => g.group)).toEqual(['Grains', 'Other crops']);
  });

  it('returns nothing for an empty catalogue', () => {
    expect(groupProduce([])).toEqual([]);
  });

  it('sorts every built-in crop into a named group', () => {
    const groups = groupProduce(DEFAULT_PRODUCE);
    expect(groups.map((g) => g.group)).toEqual(['Grains', 'Dals and pulses', 'Fruits', 'Vegetables', 'Flowers']);
    expect(groups.flatMap((g) => g.items)).toHaveLength(DEFAULT_PRODUCE.length);
  });
});
