
const TAG_PALETTE = [
  '#EDE9FE', 
  '#DBEAFE', 
  '#D1FAE5', 
  '#FEE2E2', 
  '#FEF3C7', 
  '#E0F2FE', 
  '#FCE7F3', 
  '#F0FDF4', 
];

const cache: Record<string, string> = {};

export const getTagColor = (tag: string): string => {
  if (!cache[tag]) {
    cache[tag] = TAG_PALETTE[Object.keys(cache).length % TAG_PALETTE.length];
  }
  return cache[tag];
};
