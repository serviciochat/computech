import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../data/products';
import type { Product } from '../types';
import { ProductImage } from './ProductImage';

interface HeroSectionProps {
  featuredProducts: Product[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onAddToCart: (product: Product, sourceEl: HTMLElement | null) => void;
  onOpenDetail: (product: Product) => void;
}

export function HeroSection({
  featuredProducts,
  activeIndex,
  onChangeIndex,
  onAddToCart,
  onOpenDetail,
}: HeroSectionProps) {
  const product = featuredProducts[activeIndex] ?? featuredProducts[0];
  const heroImageWrapRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + featuredProducts.length) % featuredProducts.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % featuredProducts.length);
  };

  return (
    <motion.section
      layout
      className="relative overflow-hidden rounded-3xl p-4 text-white shadow-[0_14px_34px_-12px_rgba(0,0,0,0.22)]"
      animate={{ backgroundColor: product.accentColor }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Prenda destacada"
    >
      {/* Top quiet meta line & slide arrows */}
      <div className="relative z-20 flex items-center justify-between gap-2">
        <span className="font-heading text-xs font-medium uppercase tracking-[0.16em] text-white/80">
          Destacado · {product.categoryLabel}
        </span>

        <div className="flex items-center gap-1">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
            aria-label="Prenda anterior"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/14 text-white transition-colors hover:bg-white/24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ChevronLeft className="h-4 w-4" />
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            aria-label="Siguiente prenda"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/14 text-white transition-colors hover:bg-white/24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>

      {/* Stage with giant uppercase display text behind floating product */}
      <div className="relative mt-2 flex h-[238px] items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={product.id + '-word'}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 0.95, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 1.04 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1 z-0 select-none text-center font-display text-[clamp(4.4rem,21vw,6.2rem)] uppercase leading-[0.86] tracking-tight text-white/24"
            aria-hidden="true"
          >
            {product.heroWord}
          </motion.span>
        </AnimatePresence>

        {/* Continuous floating product card positioned in front of giant display text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id + '-photo'}
            initial={{ opacity: 0, x: 32, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, x: -32, scale: 0.92, rotate: 3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="relative z-10 mt-6"
          >
            <motion.div
              animate={{
                y: [-6, 6, -6],
                rotate: [-1.4, 1.4, -1.4],
              }}
              transition={{
                duration: 4.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <button
                type="button"
                onClick={() => onOpenDetail(product)}
                className="group block rounded-[26px] bg-[#EAEAE6] p-1.5 shadow-[0_22px_38px_-10px_rgba(0,0,0,0.38)] ring-2 ring-white/40 transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                aria-label={`Ver detalles de ${product.name}`}
              >
                <div
                  ref={heroImageWrapRef}
                  className="h-[172px] w-[172px] overflow-hidden rounded-[20px] bg-[#EAEAE6]"
                >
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
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom info & primary action */}
      <div className="relative z-20 mt-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={product.id + '-info'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <h1 className="truncate font-heading text-2xl font-bold uppercase leading-none tracking-wide text-white">
                {product.name}
              </h1>
              <p className="mt-1.5 text-xs text-white/80">
                {product.fabricNote} · <span className="font-semibold text-white tabular-nums">{formatCurrency(product.price)}</span>
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dot pagination */}
          <div className="mt-3 flex items-center gap-1.5" role="tablist" aria-label="Cambiar prenda destacada">
            {featuredProducts.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Mostrar ${item.name}`}
                  onClick={() => onChangeIndex(idx)}
                  className="flex h-6 items-center px-0.5 focus-visible:outline-none"
                >
                  <motion.span
                    className="block h-1.5 rounded-full bg-white"
                    animate={{
                      width: isCurrent ? 22 : 6,
                      opacity: isCurrent ? 1 : 0.4,
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 460, damping: 24 }}
          onClick={() => onAddToCart(product, heroImageWrapRef.current)}
          className="flex min-h-[46px] shrink-0 items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-[#141414] shadow-md transition-colors hover:bg-[#F4F4F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 whitespace-nowrap"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={2.2} />
          <span className="font-heading text-xs font-bold uppercase tracking-wider">
            Agregar
          </span>
        </motion.button>
      </div>
    </motion.section>
  );
}
