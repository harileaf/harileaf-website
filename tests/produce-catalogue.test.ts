import { describe, expect, it } from 'vitest';
import { DEFAULT_PRODUCE, getProduce, putProduce } from '../src/lib/cms';

/** A stand-in for the Cloudflare KV store: the two calls the crop list uses. */
function fakeKv(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  const kv = {
    get: async (key: string) => data.get(key) ?? null,
    put: async (key: string, value: string) => void data.set(key, value),
  };
  return { kv: kv as unknown as KVNamespace, data };
}

const OLD_KEY = 'produce:catalogue';
const oldList = JSON.stringify([{ emoji: '🥭', name: 'Heritage Mangoes', category: 'Fruit', seasonal: true }]);

describe('crop list storage', () => {
  it('shows the confirmed built-in list when only the list saved before December 2026 exists', async () => {
    const { kv } = fakeKv({ [OLD_KEY]: oldList });
    expect(await getProduce(kv)).toEqual(DEFAULT_PRODUCE);
  });

  it('returns the list the owners save from the admin page', async () => {
    const { kv } = fakeKv({ [OLD_KEY]: oldList });
    const saved = [{ emoji: '🌾', name: 'Rice', category: 'Grain', seasonal: false }];
    await putProduce(kv, saved);
    expect(await getProduce(kv)).toEqual(saved);
  });

  it('leaves the old saved list in place', async () => {
    const { kv, data } = fakeKv({ [OLD_KEY]: oldList });
    await putProduce(kv, [{ emoji: '🌾', name: 'Rice', category: 'Grain', seasonal: false }]);
    expect(data.get(OLD_KEY)).toBe(oldList);
  });
});
