export interface Product {
  id: string;
  title: string;
  price: number;
  tags: string[];
}

export type SortState = 'none' | 'asc' | 'desc';
