import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  DISCOUNT_OPTIONS,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatCurrency,
} from '../data/products';
import type { CartItem, DiscountRate, Product } from '../types';
import { AnimatedNumber } from './AnimatedNumber';
import { ProductImage } from './ProductImage';

interface CartDrawerViewProps {
  items: { entry: CartItem; product: Product }[];
  subtotal: number;
  discountRate: DiscountRate;
  discountAmount: number;
  onSelectDiscount: (rate: DiscountRate) => void;
  onIncrementItem: (productId: string, size: string) => void;
  onDecrementItem: (productId: string, size: string) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
  onBrowseProducts: () => void;
}

export function CartDrawerView({
  items,
  subtotal,
  discountRate,
  discountAmount,
  onSelectDiscount,
  onIncrementItem,
  onDecrementItem,
  onRemoveItem,
  onClearCart,
  onBrowseProducts,
}: CartDrawerViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    count: number;
    discountPercent: number;
  } | null>(null);

  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shippingFee =
    items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const finalTotal = afterDiscount + shippingFee;
  const totalCount = items.reduce((acc, row) => acc + row.entry.quantity, 0);
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const freeShippingProgress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  const handleConfirmOrder = () => {
    if (items.length === 0) return;

    const code = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `CP-${code}`;
    const orderLines = items.map(({ entry, product }) =>
      `• ${product.name} | Variante: ${entry.size} | Cantidad: ${entry.quantity} | ${formatCurrency(product.price * entry.quantity)}`
    );
    const message = [
      'Hola, quiero realizar este pedido en COMPUTECH:',
      `Pedido: #${orderNumber}`,
      '',
      ...orderLines,
      '',
      `Artículos: ${totalCount}`,
      `Subtotal: ${formatCurrency(subtotal)}`,
      ...(discountRate > 0 ? [`Descuento: ${Math.round(discountRate * 100)}% (-${formatCurrency(discountAmount)})`] : []),
      `Envío: ${shippingFee === 0 ? 'Gratis' : formatCurrency(shippingFee)}`,
      `TOTAL A PAGAR: ${formatCurrency(finalTotal)}`,
      '',
      'Por favor, confirmen disponibilidad y detalles de entrega. Gracias.',
    ].join('\\n');

    const whatsappUrl = `https://wa.me/58737373738?text=${encodeURIComponent(message)}`;

    // Navigate in the same tab: mobile browsers can block window.open popups
    // after checkout state changes. This guarantees the WhatsApp handoff.
    window.location.assign(whatsappUrl);
  };

  if (confirmedOrder) {
    return (
      <motion.section
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className="flex flex-col items-center rounded-3xl bg-white px-6 py-10 text-center shadow-[0_10px_30px_-14px_rgba(0,0,0,0.12)]"
      >
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.08 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1B432C] text-white shadow-lg"
        >
          <CheckCircle2 className="h-9 w-9" strokeWidth={2} />
        </motion.div>

        <span className="mt-5 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#1B432C]">
          Pedido confirmado
        </span>
        <h2 className="mt-1 font-display text-3xl uppercase tracking-tight text-[#141414]">
          Orden #{confirmedOrder.orderNumber}
        </h2>
        <p className="mt-2 max-w-[260px] text-sm text-[#666660]">
          Preparamos tus {confirmedOrder.count}{' '}
          {confirmedOrder.count === 1 ? 'prenda' : 'prendas'} para despacho.
        </p>

        <div className="mt-6 w-full rounded-2xl bg-[#F4F4F2] p-4 text-left text-sm">
          <div className="flex items-center justify-between text-[#555550]">
            <span>Artículos</span>
            <span className="font-semibold text-[#141414] tabular-nums">
              {confirmedOrder.count}
            </span>
          </div>
          {confirmedOrder.discountPercent > 0 && (
            <div className="mt-2 flex items-center justify-between text-[#1B432C]">
              <span>Descuento</span>
              <span className="font-semibold tabular-nums">
                -{confirmedOrder.discountPercent}%
              </span>
            </div>
          )}
          <div className="mt-2.5 flex items-center justify-between border-t border-black/8 pt-2.5">
            <span className="font-heading text-xs uppercase tracking-wider text-[#555550]">
              Total del pedido
            </span>
            <span className="font-display text-2xl text-[#1B432C] tabular-nums">
              {formatCurrency(confirmedOrder.total)}
            </span>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setConfirmedOrder(null);
            onBrowseProducts();
          }}
          className="mt-6 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#141414] px-5 font-heading text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#2A2A28]"
        >
          Seguir explorando
        </motion.button>
      </motion.section>
    );
  }

  if (items.length === 0) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-3xl bg-white px-6 py-12 text-center shadow-[0_6px_22px_-12px_rgba(0,0,0,0.08)]"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#F4F4F2] text-[#7A7A74]">
          <ShoppingBag className="h-7 w-7" strokeWidth={1.8} />
        </div>
        <h2 className="mt-4 font-heading text-2xl font-bold uppercase tracking-wide text-[#141414]">
          Tu carrito está vacío
        </h2>
        <p className="mt-1.5 max-w-[240px] text-sm text-[#666660]">
          Agrega franelas, pantalones o zapatos del catálogo para ver tu resumen.
        </p>
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBrowseProducts}
          className="mt-6 flex min-h-[46px] items-center justify-center rounded-2xl bg-[#141414] px-6 font-heading text-xs font-bold uppercase tracking-wider text-white hover:bg-[#2A2A28]"
        >
          Explorar catálogo
        </motion.button>
      </motion.section>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header & clear action */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div>
          <h2 className="font-heading text-2xl font-bold uppercase leading-none tracking-wide text-[#141414]">
            Tu Carrito
          </h2>
          <p className="mt-1 text-xs text-[#666660] tabular-nums">
            {totalCount} {totalCount === 1 ? 'artículo seleccionado' : 'artículos seleccionados'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!confirmClear ? (
            <motion.button
              key="clear-idle"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setConfirmClear(true)}
              className="flex min-h-[38px] items-center gap-1.5 rounded-xl bg-white px-3 text-xs font-semibold text-[#B84122] shadow-sm transition-colors hover:bg-[#F9ECE8]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Vaciar</span>
            </motion.button>
          ) : (
            <motion.div
              key="clear-confirm"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="flex items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[38px] rounded-xl bg-[#E7E7E3] px-3 text-xs font-semibold text-[#444440]"
              >
                No
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearCart();
                  setConfirmClear(false);
                }}
                className="min-h-[38px] rounded-xl bg-[#B84122] px-3 text-xs font-semibold text-white"
              >
                Confirmar
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Free shipping bar */}
      <div className="rounded-2xl bg-white px-4 py-3 shadow-[0_4px_16px_-10px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[#444440]">
            {freeShippingRemaining === 0
              ? 'Envío gratis desbloqueado'
              : `Te faltan ${formatCurrency(freeShippingRemaining)} para envío gratis`}
          </span>
          <span className="font-heading text-[11px] uppercase tracking-wider text-[#1B432C] tabular-nums">
            {Math.round(freeShippingProgress)}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ECECE8]">
          <motion.div
            className="h-full rounded-full bg-[#1B432C]"
            animate={{ width: `${freeShippingProgress}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          />
        </div>
      </div>

      {/* Cart item cards */}
      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {items.map(({ entry, product }) => (
            <motion.article
              key={`${entry.productId}-${entry.size}`}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -36, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="flex gap-3 rounded-3xl bg-white p-3 shadow-[0_6px_20px_-10px_rgba(0,0,0,0.08)]"
            >
              <ProductImage
                src={product.image}
                alt={product.name}
                category={product.category}
                accentColor={product.accentColor}
                className="h-[88px] w-[88px] shrink-0 rounded-2xl"
              />

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span
                      className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: product.accentColor }}
                    >
                      {product.categoryLabel} · Talla {entry.size}
                    </span>
                    <h3 className="truncate font-heading text-base font-bold uppercase leading-tight tracking-wide text-[#141414]">
                      {product.name}
                    </h3>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.85 }}
                    onClick={() => onRemoveItem(entry.productId, entry.size)}
                    aria-label={`Eliminar ${product.name}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#8A8A84] transition-colors hover:bg-[#F4F4F2] hover:text-[#B84122]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <AnimatedNumber
                    value={product.price * entry.quantity}
                    className="font-heading text-base font-bold text-[#141414]"
                  />

                  <div className="flex items-center gap-1 rounded-xl bg-[#F4F4F2] p-0.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.86 }}
                      onClick={() => onDecrementItem(entry.productId, entry.size)}
                      aria-label={`Reducir cantidad de ${product.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#141414] shadow-sm"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </motion.button>
                    <span className="min-w-[26px] text-center font-heading text-sm font-bold tabular-nums text-[#141414]">
                      {entry.quantity}
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.86 }}
                      onClick={() => onIncrementItem(entry.productId, entry.size)}
                      aria-label={`Aumentar cantidad de ${product.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-sm"
                      style={{ backgroundColor: product.accentColor }}
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Checkout green total card */}
      <section className="rounded-3xl bg-[#1B432C] p-5 text-white shadow-[0_14px_34px_-12px_rgba(27,67,44,0.45)]">
        <div className="flex items-center justify-between">
          <span className="font-heading text-xs font-medium uppercase tracking-[0.14em] text-white/75">
            Descuento
          </span>
        </div>

        <div
          className="mt-2 grid grid-cols-4 gap-1 rounded-2xl bg-black/20 p-1"
          role="radiogroup"
          aria-label="Seleccionar descuento en carrito"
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
                className={`relative flex min-h-[38px] items-center justify-center rounded-xl px-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isSelected ? 'text-[#1B432C]' : 'text-white/80 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cart-discount-pill"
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

        <div className="mt-4 space-y-1.5 border-t border-white/14 pt-3.5 text-xs">
          <div className="flex items-center justify-between text-white/80">
            <span>Subtotal</span>
            <AnimatedNumber value={subtotal} className="font-medium text-white" />
          </div>

          <AnimatePresence initial={false}>
            {discountRate > 0 && (
              <motion.div
                key="cart-discount-row"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-center justify-between pt-0.5 text-[#B9E6C9]">
                  <span>Ahorro ({Math.round(discountRate * 100)}%)</span>
                  <AnimatedNumber value={discountAmount} prefix="-$" className="font-semibold" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between text-white/80">
            <span>Envío</span>
            <span className="font-medium text-white tabular-nums">
              {shippingFee === 0 ? 'Gratis' : formatCurrency(shippingFee)}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-baseline justify-between border-t border-white/14 pt-3.5">
          <span className="font-heading text-xs uppercase tracking-[0.14em] text-white/75">
            Total a pagar
          </span>
          <AnimatedNumber
            value={finalTotal}
            className="font-display text-[40px] leading-none tracking-tight text-white"
          />
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 460, damping: 24 }}
          onClick={handleConfirmOrder}
          className="mt-4 flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-white font-heading text-sm font-bold uppercase tracking-wider text-[#1B432C] shadow-md transition-colors hover:bg-[#F4F4F2]"
        >
          Confirmar pedido
        </motion.button>
      </section>
    </div>
  );
}
