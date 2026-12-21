import type { CategoryId, DiscountRate, Product, ProductCategory } from '../types';
import laptop1 from '../assets/images/laptop_1.jpg';
import laptop2 from '../assets/images/laptop_2.jpg';
import laptop3 from '../assets/images/laptop_3.jpg';
import laptop4 from '../assets/images/laptop_4.jpg';
import telefono1 from '../assets/images/telefono_1.jpg';
import telefono2 from '../assets/images/telefono_2.jpg';
import audifono1 from '../assets/images/audifono_1.jpg';
import audifono2 from '../assets/images/audifono_2.jpg';
import audifono3 from '../assets/images/audifono_3.jpg';
import audifono4 from '../assets/images/audifono_4.jpg';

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
  laptop: {
    label: 'Laptop',
    color: '#1B432C',
    softBg: '#E3ECE6',
    textOnColor: '#FFFFFF',
  },
  telefono: {
    label: 'Teléfono',
    color: '#B84122',
    softBg: '#F6E8E4',
    textOnColor: '#FFFFFF',
  },
  audifono: {
    label: 'Audífonos',
    color: '#1E242B',
    softBg: '#E4E7EA',
    textOnColor: '#FFFFFF',
  },
};

export const CATEGORY_COLORS: Record<ProductCategory, string> = {
  laptop: '#1B432C',
  telefono: '#B84122',
  audifono: '#1E242B',
};

export const DISCOUNT_OPTIONS: { label: string; value: DiscountRate }[] = [
  { label: 'Ninguno', value: 0 },
  { label: '10%', value: 0.1 },
  { label: '15%', value: 0.15 },
  { label: '20%', value: 0.2 },
];

export const PRODUCTS: Product[] = [
  // --- 4 LAPTOPS ---
  {
    id: 'laptop-pro-14',
    name: 'Laptop Pro 14',
    heroWord: 'LAPTOP',
    category: 'laptop',
    categoryLabel: 'Laptop',
    price: 750,
    image: laptop1,
    fabricNote: '16GB RAM / 512GB SSD',
    fit: 'Pantalla 14" FHD',
    description: 'Equipo rápido para trabajo, estudio y edición ligera.',
    sizes: ['512GB', '1TB'],
    accentColor: '#1B432C',
    featured: true,
  },
  {
    id: 'laptop-air-13',
    name: 'Laptop Air 13',
    heroWord: 'LAPTOP',
    category: 'laptop',
    categoryLabel: 'Laptop',
    price: 680,
    image: laptop2,
    fabricNote: '8GB RAM / 256GB SSD',
    fit: 'Ultraligera',
    description: 'Batería de larga duración y chasis de aluminio.',
    sizes: ['256GB', '512GB'],
    accentColor: '#1B432C',
    featured: true,
  },
  {
    id: 'laptop-gaming-15',
    name: 'Laptop Gaming 15',
    heroWord: 'LAPTOP',
    category: 'laptop',
    categoryLabel: 'Laptop',
    price: 980,
    image: laptop3,
    fabricNote: 'RTX / 144Hz',
    fit: 'Alto rendimiento',
    description: 'Ideal para diseño, render y juegos exigentes.',
    sizes: ['512GB', '1TB'],
    accentColor: '#1B432C',
  },
  {
    id: 'laptop-oficina-15',
    name: 'Laptop Oficina 15',
    heroWord: 'LAPTOP',
    category: 'laptop',
    categoryLabel: 'Laptop',
    price: 520,
    image: laptop4,
    fabricNote: '8GB RAM / 512GB SSD',
    fit: 'Teclado numérico',
    description: 'Pensada para administración, ventas y tareas diarias.',
    sizes: ['512GB'],
    accentColor: '#1B432C',
  },

  // --- 4 TELÉFONOS ---
  {
    id: 'telefono-x1',
    name: 'Teléfono X1',
    heroWord: 'TELÉFONO',
    category: 'telefono',
    categoryLabel: 'Teléfono',
    price: 390,
    image: telefono1,
    fabricNote: 'Cámara 108MP / 5G',
    fit: 'AMOLED 120Hz',
    description: 'Excelente fotografía nocturna y carga rápida.',
    sizes: ['128GB', '256GB'],
    accentColor: '#B84122',
    featured: true,
  },
  {
    id: 'telefono-lite-a',
    name: 'Teléfono Lite A',
    heroWord: 'TELÉFONO',
    category: 'telefono',
    categoryLabel: 'Teléfono',
    price: 210,
    image: telefono2,
    fabricNote: 'Batería 5000mAh',
    fit: 'Doble SIM',
    description: 'Equilibrio entre precio, autonomía y fluidez.',
    sizes: ['128GB'],
    accentColor: '#B84122',
  },
  {
    id: 'telefono-ultra-s',
    name: 'Teléfono Ultra S',
    heroWord: 'TELÉFONO',
    category: 'telefono',
    categoryLabel: 'Teléfono',
    price: 640,
    image: `${import.meta.env.BASE_URL}src/assets/images/telefono-3.jpg`,
    fabricNote: 'Zoom óptico / 5G',
    fit: 'Resistente al agua',
    description: 'Rendimiento de gama alta y video estabilizado.',
    sizes: ['256GB', '512GB'],
    accentColor: '#B84122',
  },
  {
    id: 'telefono-compact',
    name: 'Teléfono Compact',
    heroWord: 'TELÉFONO',
    category: 'telefono',
    categoryLabel: 'Teléfono',
    price: 295,
    image: `${import.meta.env.BASE_URL}src/assets/images/telefono-4.jpg`,
    fabricNote: 'NFC / Carga rápida',
    fit: 'Uso a una mano',
    description: 'Cómodo en bolsillo con respuesta ágil para apps y redes.',
    sizes: ['128GB', '256GB'],
    accentColor: '#B84122',
  },

  // --- 4 AUDÍFONOS ---
  {
    id: 'audifono-anc-pro',
    name: 'Audífonos ANC Pro',
    heroWord: 'AUDÍFONOS',
    category: 'audifono',
    categoryLabel: 'Audífonos',
    price: 85,
    image: audifono1,
    fabricNote: 'Cancelación activa',
    fit: 'Over-ear Bluetooth',
    description: 'Aislamiento de ruido para viajes, oficina y estudio.',
    sizes: ['Negro', 'Plata'],
    accentColor: '#1E242B',
    featured: true,
  },
  {
    id: 'audifono-buds-go',
    name: 'Audífonos Buds Go',
    heroWord: 'AUDÍFONOS',
    category: 'audifono',
    categoryLabel: 'Audífonos',
    price: 45,
    image: audifono2,
    fabricNote: 'Estuche 30h',
    fit: 'In-ear ligeros',
    description: 'Conexión estable y micrófono claro para llamadas.',
    sizes: ['Blanco', 'Negro'],
    accentColor: '#1E242B',
  },
  {
    id: 'audifono-studio',
    name: 'Audífonos Studio',
    heroWord: 'AUDÍFONOS',
    category: 'audifono',
    categoryLabel: 'Audífonos',
    price: 120,
    image: audifono3,
    fabricNote: 'Audio Hi-Res',
    fit: 'Almohadillas suaves',
    description: 'Sonido limpio y detallado para música y edición.',
    sizes: ['Negro'],
    accentColor: '#1E242B',
  },
  {
    id: 'audifono-sport',
    name: 'Audífonos Sport',
    heroWord: 'AUDÍFONOS',
    category: 'audifono',
    categoryLabel: 'Audífonos',
    price: 55,
    image: audifono4,
    fabricNote: 'Resistente a sudor',
    fit: 'Sujeción deportiva',
    description: 'Pensados para gimnasio, correr y entrenamientos.',
    sizes: ['Negro', 'Rojo'],
    accentColor: '#1E242B',
  },
];

export const FREE_SHIPPING_THRESHOLD = 100;
export const STANDARD_SHIPPING_FEE = 6;

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}
