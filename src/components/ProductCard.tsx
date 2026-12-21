import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { formatCurrency } from '../data/products';
import type { Product } from '../types';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  quantity: number;
  index: number;
  onIncrement: (product: Product, sourceEl: HTMLElement | null) => void;
  onDecrement: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
}

export function ProductCard({
  product,
  quantity,
  index,
  onIncrement,
  onDecrement,
  onOpenDetail,
}: ProductCardProps) {
  const imageWrapRef = useRef<HTMLDivElement>(null);

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.95 }}
      whileHover={{ y: -3 }}
      transition={{
        layout: { type: 'spring', stiffness: 360, damping: 30 },
        opacity: { duration: 0.24, delay: Math.min(index * 0.04, 0.18) },
        y: { type: 'spring', stiffness: 380, damping: 28 },
        scale: { type: 'spring', stiffness: 380, damping: 28 },
      }}
      className="flex flex-col overflow-hidden rounded-3xl bg-white p-3 shadow-[0_6px_22px_-10px_rgba(0,0,0,0.1)]"
    >
      {/* Product Image Stage */}
      <button
        type="button"
        onClick={() => onOpenDetail(product)}
        className="group relative block w-full overflow-hidden rounded-2xl bg-[#EAEAE6] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]/40"
        aria-label={`Ver detalles de ${product.name}`}
      >
        <div ref={imageWrapRef} className="aspect-square w-full overflow-hidden rounded-2xl bg-[#EAEAE6]">
          <ProductImage
            src={product.image}
            alt={product.name}
            category={product.category}
            accentColor={product.accentColor}
            className="h-full w-full"
            imgClassName="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </button>

      {/* Product Info */}
      <div className="mt-3 flex flex-1 flex-col justify-between gap-2.5 px-0.5">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="text-left focus-visible:outline-none"
        >
          <div className="flex items-center justify-between gap-1">
            <span
              className="font-heading text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: product.accentColor }}
            >
              {product.categoryLabel}
            </span>
            <span className="font-heading text-[15px] font-bold tracking-tight text-[#141414] tabular-nums">
              {formatCurrency(product.price)}
            </span>
          </div>

          <h3 className="mt-0.5 line-clamp-1 font-heading text-[17px] font-bold uppercase leading-snug tracking-wide text-[#141414]">
            {product.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-[11px] text-[#666660]">
            {product.fabricNote}
          </p>
        </button>

        {/* Quantity Stepper Row: "-", qty, "+" */}
        <div className="flex items-center justify-between gap-1 rounded-2xl bg-[#F4F4F2] p-1">
          <motion.button
            type="button"
            whileTap={{ scale: 0.86 }}
            transition={{ type: 'spring', stiffness: 520, damping: 24 }}
            onClick={() => onDecrement(product)}
            disabled={quantity === 0}
            aria-label={`Quitar una unidad de ${product.name}`}
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]/40 ${
              quantity === 0
                ? 'cursor-not-allowed bg-white/60 text-[#B4B4AE]'
                : 'bg-white text-[#141414] shadow-sm hover:bg-[#EAEAE6]'
            }`}
          >
            <Minus className="h-4 w-4" strokeWidth={2.4} />
          </motion.button>

          <div className="relative flex h-9 flex-1 items-center justify-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={quantity}
                initial={{ y: 12, opacity: 0, scale: 0.75 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -12, opacity: 0, scale: 0.75 }}
                transition={{ type: 'spring', stiffness: 460, damping: 26 }}
                className="font-heading text-base font-bold tabular-nums text-[#141414]"
              >
                {quantity}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.86 }}
            transition={{ type: 'spring', stiffness: 520, damping: 24 }}
            onClick={() => onIncrement(product, imageWrapRef.current)}
            aria-label={`Agregar ${product.name} al carrito`}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
            style={{ backgroundColor: product.accentColor }}
          >
            <Plus className="h-4 w-4" strokeWidth={2.6} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
