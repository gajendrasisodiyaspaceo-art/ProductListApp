import { Product } from '../types';

export const MIN_SEARCH_LENGTH = 3;

export const filterProducts = (products: Product[], query: string): Product[] => {
  const q = query.toLowerCase().trim();
  if (q.length < MIN_SEARCH_LENGTH) return products;

  return products.filter(
    product =>
      product.title.toLowerCase().includes(q) ||
      product.tags.some(tag => tag.toLowerCase().includes(q)),
  );
};
