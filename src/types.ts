export type CategoryId = 'todos' | 'laptop' | 'telefono' | 'audifono';

export type ProductCategory = Exclude<CategoryId, 'todos'>;

export type DiscountRate = 0 | 0.1 | 0.15 | 0.2;

export type ViewTab = 'inicio' | 'productos' | 'carrito';

export interface Product {
  id: string;
  name: string;
  heroWord: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  image: string;
  fabricNote: string;
  fit: string;
  description: string;
  sizes: string[];
  accentColor: string;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size: string;
}

export interface FlyingClone {
  id: string;
  image: string;
  alt: string;
  startX: number;
  startY: number;
  startSize: number;
  targetX: number;
  targetY: number;
  accentColor: string;
}
