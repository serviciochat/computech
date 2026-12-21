import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';
import { formatCurrency } from '../data/products';
import type { Product } from '../types';
import { ProductImage } from './ProductImage';

interface ProductDetailSheetProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, sourceEl: HTMLElement | null) => void;
}

export function ProductDetailSheet({
  product,
  onClose,
  onAddToCart,
}: ProductDetailSheetProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] ?? product.sizes[0]);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            aria-label="Cerrar detalle"
          />

          {/* Sheet aligned to mobile frame width */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-full max-w-[460px] rounded-t-[32px] bg-[#F4F4F2] px-5 pb-6 pt-3 shadow-2xl"
          >
            {/* Grab bar */}
            <div className="mx-auto h-1.5 w-11 rounded-full bg-black/15" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141414] shadow-sm hover:bg-[#EAEAE6]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mt-4 flex gap-4">
              <div
                ref={imgWrapRef}
                className="h-[126px] w-[126px] shrink-0 overflow-hidden rounded-3xl bg-[#EAEAE6] shadow-sm"
              >
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  category={product.category}
                  accentColor={product.accentColor}
                  className="h-full w-full"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-center pr-6">
                <span
                  className="font-heading text-xs font-semibold uppercase tracking-[0.14em]"
                  style={{ color: product.accentColor }}
                >
                  {product.categoryLabel}
                </span>
                <h2 className="mt-1 font-display text-3xl uppercase leading-[0.95] text-[#141414]">
                  {product.name}
                </h2>
                <p className="mt-2 font-heading text-xl font-bold text-[#141414] tabular-nums">
                  {formatCurrency(product.price)}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#555550]">
              {product.description}
            </p>
            <p className="mt-2 text-xs text-[#777770]">
              {product.fabricNote} · {product.fit}
            </p>

            {/* Size Selector */}
            <div className="mt-5">
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#444440]">
                Selecciona tu talla
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[42px] min-w-[48px] rounded-xl px-3 font-heading text-sm font-bold uppercase transition-colors ${
                        active
                          ? 'text-white shadow-sm'
                          : 'bg-white text-[#141414] hover:bg-[#EAEAE6]'
                      }`}
                      style={active ? { backgroundColor: product.accentColor } : undefined}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 460, damping: 24 }}
              onClick={() => {
                onAddToCart(product, selectedSize || product.sizes[0], imgWrapRef.current);
                onClose();
              }}
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl text-white shadow-lg"
              style={{ backgroundColor: product.accentColor }}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={2.2} />
              <span className="font-heading text-sm font-bold uppercase tracking-wider">
                Agregar al carrito · {formatCurrency(product.price)}
              </span>
            </motion.button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
