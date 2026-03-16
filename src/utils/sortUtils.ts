import { Product, SortState } from '../types';

export const SORT_CYCLE: SortState[] = ['none', 'asc', 'desc'];

export const SORT_LABEL: Record<SortState, string> = {
  none: 'Sort by Price',
  asc:  'Price: Low–High',
  desc: 'Price: High–Low',
};

export const nextSortState = (current: SortState): SortState => {
  const idx = SORT_CYCLE.indexOf(current);
  return SORT_CYCLE[(idx + 1) % SORT_CYCLE.length];
};

export const sortProducts = (products: Product[], sortState: SortState): Product[] => {
  if (sortState === 'asc')  return [...products].sort((a, b) => a.price - b.price);
  if (sortState === 'desc') return [...products].sort((a, b) => b.price - a.price);
  return products;
};
