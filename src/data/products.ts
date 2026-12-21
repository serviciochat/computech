import type { CategoryId, DiscountRate, Product, ProductCategory } from '../types';

export const CATEGORY_META: Record<
  CategoryId,
  { label: string; color: string; softBg: string; textOnColor: string }
> = {
  todos: {
    label: 'Todos',
    color: '#141414',
    softBg: '#E6E6E2',
    textOnColor: '#FFFFFF',
  },
  franela: {
    label: 'Franela',
    color: '#B84122',
    softBg: '#F6E8E4',
    textOnColor: '#FFFFFF',
  },
  pantalon: {
    label: 'Pantalón',
    color: '#1B432C',
    softBg: '#E3ECE6',
    textOnColor: '#FFFFFF',
  },
  zapato: {
    label: 'Zapato',
    color: '#1E242B',
    softBg: '#E4E7EA',
    textOnColor: '#FFFFFF',
  },
};

export const CATEGORY_COLORS: Record<ProductCategory, string> = {
  franela: '#B84122',
  pantalon: '#1B432C',
  zapato: '#1E242B',
};

export const DISCOUNT_OPTIONS: { label: string; value: DiscountRate }[] = [
  { label: 'Ninguno', value: 0 },
  { label: '10%', value: 0.1 },
  { label: '15%', value: 0.15 },
  { label: '20%', value: 0.2 },
];

export const PRODUCTS: Product[] = [
  {
    id: 'franela-oversize',
    name: 'Franela Oversize',
    heroWord: 'FRANELA',
    category: 'franela',
    categoryLabel: 'Franela',
    price: 38,
    image: '/src/assets/images/franela_oversize_rust_1797878364710.jpg',
    fabricNote: 'Algodón pesado 280g',
    fit: 'Corte amplio',
    description:
      'Tejido de punto grueso con hombros caídos y cuello acanalado reforzado. Teñido en tono terracota mate que mantiene su forma tras cada lavado.',
    sizes: ['S', 'M', 'L', 'XL'],
    accentColor: '#B84122',
    featured: true,
  },
  {
    id: 'pantalon-cargo',
    name: 'Pantalón Cargo',
    heroWord: 'CARGO',
    category: 'pantalon',
    categoryLabel: 'Pantalón',
    price: 68,
    image: '/src/assets/images/pantalon_cargo_forest_1797878366546.jpg',
    fabricNote: 'Gabardina técnica',
    fit: 'Pierna recta',
    description:
      'Bolsillos laterales con fuelle y botones mate a tono en verde bosque profundo. Diseño funcional pensado para movilidad diaria.',
    sizes: ['28', '30', '32', '34'],
    accentColor: '#1B432C',
    featured: true,
  },
  {
    id: 'zapato-urbano',
    name: 'Zapato Urbano',
    heroWord: 'URBANO',
    category: 'zapato',
    categoryLabel: 'Zapato',
    price: 95,
    image: '/src/assets/images/zapato_urbano_slate_1797878365193.jpg',
    fabricNote: 'Cuero y gamuza',
    fit: 'Talla regular',
    description:
      'Silueta baja minimalista en carbón pizarra con puntera en gamuza cepillada y suela vulcanizada cosida de alto agarre.',
    sizes: ['39', '40', '41', '42', '43'],
    accentColor: '#1E242B',
    featured: true,
  },
  {
    id: 'franela-essential',
    name: 'Franela Essential',
    heroWord: 'ESSENTIAL',
    category: 'franela',
    categoryLabel: 'Franela',
    price: 32,
    image: '/src/assets/images/franela_essential_cream_1797878365191.jpg',
    fabricNote: 'Algodón peinado 260g',
    fit: 'Corte boxy',
    description:
      'Base crudo hueso con vivo contraste en el interior del cuello terracota. Caída estructurada ideal para llevar sola o en capas.',
    sizes: ['S', 'M', 'L', 'XL'],
    accentColor: '#B84122',
  },
  {
    id: 'pantalon-chino',
    name: 'Pantalón Relaxed Chino',
    heroWord: 'CHINO',
    category: 'pantalon',
    categoryLabel: 'Pantalón',
    price: 62,
    image: '/src/assets/images/pantalon_chino_olive_1797878364587.jpg',
    fabricNote: 'Sarga orgánica',
    fit: 'Tapered pinzas',
    description:
      'Pinzas frontales limpias y bajo con doblez en verde oliva apagado. Combina comodidad urbana con terminación sastre.',
    sizes: ['28', '30', '32', '34'],
    accentColor: '#1B432C',
  },
  {
    id: 'zapato-suede',
    name: 'Zapato Suede Low',
    heroWord: 'SUEDE',
    category: 'zapato',
    categoryLabel: 'Zapato',
    price: 88,
    image: '/src/assets/images/zapato_suede_stone_1797878365205.jpg',
    fabricNote: 'Gamuza tono piedra',
    fit: 'Amortiguado',
    description:
      'Diseño runner contemporáneo con entresuela esculpida en crema, refuerzo en talón grafito y textura de gamuza suave.',
    sizes: ['39', '40', '41', '42', '43'],
    accentColor: '#1E242B',
  },
];

export const FREE_SHIPPING_THRESHOLD = 100;
export const STANDARD_SHIPPING_FEE = 6;

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}
