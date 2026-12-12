export type ProductKind =
  | 'phone' | 'laptop' | 'monitor' | 'headphones' | 'camera' | 'watch'
  | 'shoe' | 'tshirt' | 'backpack' | 'bottle' | 'kettle' | 'lamp';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  kind: ProductKind;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  stock: number;
  colors: ProductColor[];
  highlights: string[];
  description: string;
  tags: string[];
}

export interface Category {
  slug: string;
  name: string;
}

export interface CartItem {
  productId: number;
  colorIndex: number;
  qty: number;
}

export interface CartLine extends CartItem {
  product: Product;
  color: ProductColor;
  lineTotal: number;
}

export interface Order {
  id: string;
  date: Date;
  lines: CartLine[];
  total: number;
  method: string;
  paidWith: string;
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
