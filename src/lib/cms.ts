import type { Photo, ProduceItem, ContentFields } from './cms-types';

export async function listPhotos(kv: KVNamespace): Promise<Photo[]> {
  const raw = await kv.get('photos:index');
  if (!raw) return [];
  const keys: Array<{ key: string; label: string; category?: string }> = JSON.parse(raw);
  return keys.map(({ key, label, category }) => ({
    key,
    label,
    category,
    url: `/api/photos/image?key=${encodeURIComponent(key)}`,
  }));
}

export async function addPhoto(kv: KVNamespace, r2: R2Bucket, file: File, label: string, category?: string): Promise<Photo> {
  const ext = file.name.split('.').pop() ?? 'jpg';
  const safeLabel = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const key = `photos/${Date.now()}-${safeLabel}.${ext}`;
  await r2.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });
  const existing = await listPhotos(kv);
  const updated = [
    ...existing.map(({ key: k, label: l, category: c }) => ({ key: k, label: l, category: c })),
    { key, label, category },
  ];
  await kv.put('photos:index', JSON.stringify(updated));
  return { key, label, category, url: `/api/photos/image?key=${encodeURIComponent(key)}` };
}

export async function deletePhoto(kv: KVNamespace, r2: R2Bucket, key: string): Promise<void> {
  await r2.delete(key);
  const existing = await listPhotos(kv);
  const updated = existing
    .filter((p) => p.key !== key)
    .map(({ key: k, label: l, category: c }) => ({ key: k, label: l, category: c }));
  await kv.put('photos:index', JSON.stringify(updated));
}

// Crops the owners confirmed as grown at Pinjal (2 December 2026). Shown until the owners save
// their own list at /admin/produce.
export const DEFAULT_PRODUCE: ProduceItem[] = [
  { emoji: '🌾', name: 'Rice', category: 'Grain', seasonal: false },
  { emoji: '🌾', name: 'Red Rice', category: 'Grain', seasonal: false },
  { emoji: '🌾', name: 'Other Rice Varieties', category: 'Grain', seasonal: false },
  { emoji: '🌾', name: 'Millets', category: 'Grain', seasonal: false },
  { emoji: '🌽', name: 'Corn', category: 'Grain', seasonal: false },
  { emoji: '🫘', name: 'Dals', category: 'Pulse', seasonal: false },
  { emoji: '🫘', name: 'Pulses', category: 'Pulse', seasonal: false },
  { emoji: '🫘', name: 'Chavli (Cow Pea)', category: 'Pulse', seasonal: false },
  { emoji: '🥭', name: 'Kesar Mango', category: 'Fruit', seasonal: true },
  { emoji: '🥭', name: 'Alphonso Mango', category: 'Fruit', seasonal: true },
  { emoji: '🥭', name: 'Payri Mango', category: 'Fruit', seasonal: true },
  { emoji: '🥭', name: 'Langda Mango', category: 'Fruit', seasonal: true },
  { emoji: '🥭', name: 'Rajapuri Mango', category: 'Fruit', seasonal: true },
  { emoji: '🥭', name: 'Badami Mango', category: 'Fruit', seasonal: true },
  { emoji: '🟤', name: 'Chikoo', category: 'Fruit', seasonal: false },
  { emoji: '🍈', name: 'Patasha Muskmelon', category: 'Fruit', seasonal: true },
  { emoji: '🍉', name: 'Watermelon', category: 'Fruit', seasonal: true },
  { emoji: '🐉', name: 'Dragon Fruit', category: 'Fruit', seasonal: false },
  { emoji: '🍈', name: 'Papaya', category: 'Fruit', seasonal: false },
  { emoji: '🍋', name: 'Lemon', category: 'Fruit', seasonal: false },
  { emoji: '🫐', name: 'Black Jamun', category: 'Fruit', seasonal: true },
  { emoji: '🌳', name: 'Laxman Fruit', category: 'Fruit', seasonal: false },
  { emoji: '🌿', name: 'Methi', category: 'Vegetable', seasonal: false },
  { emoji: '🥬', name: 'Leafy Vegetables', category: 'Vegetable', seasonal: false },
  { emoji: '🫛', name: 'Okra', category: 'Vegetable', seasonal: false },
  { emoji: '🥔', name: 'Suran (Elephant Foot)', category: 'Vegetable', seasonal: false },
  { emoji: '🌿', name: 'Moringa', category: 'Vegetable', seasonal: false },
  { emoji: '🌹', name: 'Roses', category: 'Flower', seasonal: false },
  { emoji: '🌻', name: 'Marigold', category: 'Flower', seasonal: true },
  { emoji: '🪷', name: 'Lilies', category: 'Flower', seasonal: true },
];

// Where the owners' saved crop list lives. The name changed on 2 December 2026, when the owners
// confirmed a new list (DEFAULT_PRODUCE above). The list saved before that date stays under
// 'produce:catalogue' and is no longer read, so the site shows the confirmed list until the
// owners save a change at /admin/produce.
const PRODUCE_KEY = 'produce:catalogue:v2';

export async function getProduce(kv: KVNamespace): Promise<ProduceItem[]> {
  const raw = await kv.get(PRODUCE_KEY);
  return raw ? JSON.parse(raw) : DEFAULT_PRODUCE;
}

export async function putProduce(kv: KVNamespace, items: ProduceItem[]): Promise<void> {
  await kv.put(PRODUCE_KEY, JSON.stringify(items));
}

export const DEFAULT_CONTENT: ContentFields = {
  heroBadge: 'Bulk and wholesale supply',
  heroLine1: 'Bulk farm produce',
  heroLine2: 'from Pinjal, Wada',
  heroSubtitle: 'Grains, pulses, fruits, vegetables and flowers grown on our farm and supplied in bulk.',
  catalogueHeadline: 'What we grow at Pinjal',
  photoStripHeadline: 'Photos from the farm at Pinjal',
  organicPromiseHeadline: 'Grown on our farm at Pinjal.',
};

export async function getContent(kv: KVNamespace): Promise<ContentFields> {
  const raw = await kv.get('content:produce-page');
  return raw ? JSON.parse(raw) : DEFAULT_CONTENT;
}

export async function putContent(kv: KVNamespace, fields: ContentFields): Promise<void> {
  await kv.put('content:produce-page', JSON.stringify(fields));
}
