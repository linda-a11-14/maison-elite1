export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  badge?: 'new' | 'sale' | '';
  category: string;
  gender: 'femme' | 'homme';
  img: string;
  desc: string;
  sizes: string[];
  stock: number;
}

export interface CartItem extends Product {
  qty: number;
  selectedSize?: string;
}

export type SortOption = '' | 'price-asc' | 'price-desc' | 'name-asc' | 'newest';
export type GenderCategory = 'femme' | 'homme';
