import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DISCOUNT_OPTIONS } from '../data/products';
import type { DiscountRate } from '../types';
import { AnimatedNumber } from './AnimatedNumber';

interface TotalSummaryCardProps {
  itemCount: number;
  subtotal: number;
  discountRate: DiscountRate;
  discountAmount: number;
  total: number;
  onSelectDiscount: (rate: DiscountRate) => void;
  onGoToCart: () => void;
}

export function TotalSummaryCard({
  itemCount,
  subtotal,
  discountRate,
  discountAmount,
  total,
  onSelectDiscount,
  onGoToCart,
}: TotalSummaryCardProps) {
  return (
    <motion.section
      layout
      className="rounded-3xl bg-[#1B432C] p-5 text-white shadow-[0_14px_34px_-12px_rgba(27,67,44,0.45)]"
      aria-label="Resumen de descuentos y total"
    >
      {/* Discount selector header */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-heading text-xs font-medium uppercase tracking-[0.14em] text-white/75">
          Descuento aplicado
        </span>
        <span className="text-xs font-medium text-white/75 tabular-nums">
          {itemCount} {itemCount === 1 ? 'prenda' : 'prendas'}
        </span>
      </div>

      {/* Discount segmented selector with layoutId */}
      <div
        className="mt-2.5 grid grid-cols-4 gap-1 rounded-2xl bg-black/20 p-1"
        role="radiogroup"
        aria-label="Seleccionar descuento"
      >
        {DISCOUNT_OPTIONS.map((option) => {
          const isSelected = discountRate === option.value;
          return (
            <button
              key={option.label}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectDiscount(option.value)}
              className={`relative flex min-h-[38px] items-center justify-center rounded-xl px-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                isSelected ? 'text-[#1B432C]' : 'text-white/80 hover:text-white'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="summary-discount-pill"
                  className="absolute inset-0 rounded-xl bg-white shadow-sm"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                />
              )}
              <span className="relative z-10 font-heading uppercase tracking-wide tabular-nums">
                {option.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtotals & animated final total */}
      <div className="mt-4 space-y-1.5 border-t border-white/14 pt-3.5 text-xs">
        <div className="flex items-center justify-between text-white/80">
          <span>Subtotal</span>
          <AnimatedNumber value={subtotal} className="font-medium text-white" />
        </div>

        <AnimatePresence initial={false}>
          {discountRate > 0 && (
            <motion.div
              key="discount-row"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="flex items-center justify-between pt-0.5 text-[#B9E6C9]">
                <span>Ahorro ({Math.round(discountRate * 100)}%)</span>
                <AnimatedNumber value={discountAmount} prefix="-$" className="font-semibold" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-3.5 flex items-end justify-between gap-3">
        <div>
          <span className="block font-heading text-[11px] uppercase tracking-[0.14em] text-white/70">
            Total estimado
          </span>
          <AnimatedNumber
            value={total}
            className="font-display text-[38px] leading-none tracking-tight text-white"
          />
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03, x: 1 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 460, damping: 24 }}
          onClick={onGoToCart}
          className="flex min-h-[46px] shrink-0 items-center gap-1.5 rounded-2xl bg-white px-4 py-2.5 text-[#1B432C] shadow-sm transition-colors hover:bg-[#F4F4F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 whitespace-nowrap"
        >
          <span className="font-heading text-xs font-bold uppercase tracking-wider">
            Ver carrito
          </span>
          <ArrowRight className="h-4 w-4" strokeWidth={2.3} />
        </motion.button>
      </div>
    </motion.section>
  );
}
