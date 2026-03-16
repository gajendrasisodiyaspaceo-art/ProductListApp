// Pastel tag palette — matches new violet/slate theme
const TAG_PALETTE = [
  '#EDE9FE', // violet-100
  '#DBEAFE', // blue-100
  '#D1FAE5', // emerald-100
  '#FEE2E2', // red-100
  '#FEF3C7', // amber-100
  '#E0F2FE', // sky-100
  '#FCE7F3', // pink-100
  '#F0FDF4', // green-50
];

const cache: Record<string, string> = {};

export const getTagColor = (tag: string): string => {
  if (!cache[tag]) {
    cache[tag] = TAG_PALETTE[Object.keys(cache).length % TAG_PALETTE.length];
  }
  return cache[tag];
};
