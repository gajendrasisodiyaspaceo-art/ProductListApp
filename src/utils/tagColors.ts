const TAG_PALETTE = [
  '#E8F4FD',
  '#FFF3E0',
  '#E8F5E9',
  '#F3E5F5',
  '#FCE4EC',
  '#E0F7FA',
  '#FFFDE7',
];

const cache: Record<string, string> = {};

export const getTagColor = (tag: string): string => {
  if (!cache[tag]) {
    cache[tag] = TAG_PALETTE[Object.keys(cache).length % TAG_PALETTE.length];
  }
  return cache[tag];
};
