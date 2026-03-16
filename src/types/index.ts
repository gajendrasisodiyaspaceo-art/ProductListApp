export interface Product {
  id: string;
  title: string;
  price: number;
  tags: string[];
  image: ReturnType<typeof require>;
}

export type SortState = 'none' | 'asc' | 'desc';
