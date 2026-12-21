/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Search, ShoppingBag, X } from 'lucide-react';
import { BottomNavBar } from './components/BottomNavBar';
import { CartDrawerView } from './components/CartDrawerView';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { FlyToCartLayer } from './components/FlyToCartLayer';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailSheet } from './components/ProductDetailSheet';
import { TotalSummaryCard } from './components/TotalSummaryCard';
import { CATEGORY_META, PRODUCTS } from './data/products';
import type {
  CartItem,
  CategoryId,
  DiscountRate,
  FlyingClone,
  Product,
  ViewTab,
} from './types';

const STORAGE_KEY_CART = 'kronos_catalog_cart_v1';
const STORAGE_KEY_DISCOUNT = 'kronos_catalog_discount_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CART);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Ignore storage errors
  }
  return [];
}

function loadInitialDiscount(): DiscountRate {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DISCOUNT);
    if (!raw) return 0;
    const num = Number(raw);
    if (num === 0 || num === 0.1 || num === 0.15 || num === 0.2) return num;
  } catch {
    // Ignore storage errors
  }
  return 0;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('inicio');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('todos');
  const [heroIndex, setHeroIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [discountRate, setDiscountRate] = useState<DiscountRate>(loadInitialDiscount);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [flyingClones, setFlyingClones] = useState<FlyingClone[]>([]);
  const [cartBounceSignal, setCartBounceSignal] = useState<number>(0);

  const cartButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.featured),
    []
  );

  // Sync cart & discount to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DISCOUNT, String(discountRate));
    } catch {
      // Ignore storage quota issues
    }
  }, [discountRate]);

  // Sync hero spotlight when choosing a specific category
  const handleSelectCategory = useCallback(
    (category: CategoryId) => {
      setActiveCategory(category);
      if (category !== 'todos') {
        const idx = featuredProducts.findIndex((p) => p.category === category);
        if (idx !== -1) setHeroIndex(idx);
      }
    },
    [featuredProducts]
  );

  // Scroll to top when changing main tabs
  const handleSelectTab = useCallback((tab: ViewTab) => {
    setActiveTab(tab);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Category item counts
  const categoryCounts = useMemo<Record<CategoryId, number>>(
    () => ({
      todos: PRODUCTS.length,
      laptop: PRODUCTS.filter((p) => p.category === 'laptop').length,
      telefono: PRODUCTS.filter((p) => p.category === 'telefono').length,
      audifono: PRODUCTS.filter((p) => p.category === 'audifono').length,
    }),
    []
  );

  // Filtered products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat =
        activeCategory === 'todos' || product.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q.length === 0 ||
        product.name.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.fabricNote.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Quantity lookup per productId across sizes
  const quantityByProduct = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      map[item.productId] = (map[item.productId] ?? 0) + item.quantity;
    }
    return map;
  }, [cart]);

  // Detailed cart rows
  const cartRows = useMemo(() => {
    return cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        return product ? { entry, product } : null;
      })
      .filter((x): x is { entry: CartItem; product: Product } => x !== null);
  }, [cart]);

  const totalItemCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  // Hold the badge tick until the flying clone actually lands in the cart icon
  const displayedCartCount = Math.max(0, totalItemCount - flyingClones.length);

  const subtotal = useMemo(
    () => cartRows.reduce((acc, row) => acc + row.product.price * row.entry.quantity, 0),
    [cartRows]
  );

  const discountAmount = subtotal * discountRate;
  const totalAfterDiscount = Math.max(0, subtotal - discountAmount);

  // Launch parabolic fly-to-cart clone from source image element to Cart icon
  const launchFlyToCart = useCallback(
    (product: Product, sourceEl: HTMLElement | null) => {
      const targetEl = cartButtonRef.current;
      if (!sourceEl || !targetEl) {
        setCartBounceSignal((s) => s + 1);
        return;
      }

      const startRect = sourceEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      const clone: FlyingClone = {
        id: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        image: product.image,
        alt: product.name,
        startX: startRect.left + startRect.width / 2,
        startY: startRect.top + startRect.height / 2,
        startSize: Math.min(startRect.width, startRect.height),
        targetX: targetRect.left + targetRect.width / 2,
        targetY: targetRect.top + targetRect.height / 2 - 8,
        accentColor: product.accentColor,
      };

      setFlyingClones((prev) => [...prev, clone]);
    },
    []
  );

  const handleCloneArrive = useCallback((cloneId: string) => {
    setFlyingClones((prev) => prev.filter((c) => c.id !== cloneId));
    setCartBounceSignal((s) => s + 1);
  }, []);

  const addProductToCart = useCallback(
    (product: Product, size: string, sourceEl: HTMLElement | null) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.size === size
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [...prev, { productId: product.id, size, quantity: 1 }];
      });
      launchFlyToCart(product, sourceEl);
    },
    [launchFlyToCart]
  );

  const handleIncrementFromCard = useCallback(
    (product: Product, sourceEl: HTMLElement | null) => {
      const defaultSize = product.sizes[1] ?? product.sizes[0];
      addProductToCart(product, defaultSize, sourceEl);
    },
    [addProductToCart]
  );

  const handleDecrementFromCard = useCallback((product: Product) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.productId === product.id);
      if (idx === -1) return prev;
      const current = prev[idx];
      if (current.quantity <= 1) {
        return prev.filter((_, i) => i !== idx);
      }
      const next = [...prev];
      next[idx] = { ...current, quantity: current.quantity - 1 };
      return next;
    });
  }, []);

  const handleIncrementCartItem = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
    setCartBounceSignal((s) => s + 1);
  }, []);

  const handleDecrementCartItem = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const activeAccentColor = CATEGORY_META[activeCategory].color;

  return (
    <MotionConfig reducedMotion="user">
      {/* Desktop centered neutral stage; full edge-to-edge on mobile */}
      <div className="flex h-dvh w-full items-center justify-center bg-[#E5E5E0] md:py-5">
        <div className="relative flex h-full w-full max-w-[460px] flex-col overflow-hidden bg-[#F4F4F2] md:h-[852px] md:max-h-[calc(100dvh-2.5rem)] md:rounded-[38px] md:border md:border-black/10 md:shadow-[0_28px_80px_-20px_rgba(0,0,0,0.22)]">
          {/* Compact Top App Header */}
          <header className="shrink-0 bg-[#F4F4F2]/92 px-5 pb-3 pt-4 backdrop-blur-md">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleSelectTab('inicio')}
                className="font-display text-[26px] uppercase leading-none tracking-tight text-[#141414] focus-visible:outline-none"
              >
                TIENDA DE MARÍA
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => handleSelectTab('carrito')}
                aria-label="Abrir carrito de compras"
                className="flex min-h-[40px] items-center gap-2 rounded-2xl bg-white px-3.5 py-2 text-[#141414] shadow-sm transition-colors hover:bg-[#EAEAE6]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={2.2} />
                <span className="font-heading text-xs font-bold uppercase tracking-wider tabular-nums">
                  {displayedCartCount}
                </span>
              </motion.button>
            </div>
          </header>

          {/* Main scrollable content viewport */}
          <main
            ref={scrollContainerRef}
            className="no-scrollbar flex-1 overflow-y-auto overflow-x-hidden px-4 pb-6 pt-1"
          >
            <AnimatePresence mode="wait">
              {activeTab === 'inicio' && (
                <motion.div
                  key="tab-inicio"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <HeroSection
                    featuredProducts={featuredProducts}
                    activeIndex={heroIndex}
                    onChangeIndex={setHeroIndex}
                    onAddToCart={(product, el) =>
                      addProductToCart(product, product.sizes[1] ?? product.sizes[0], el)
                    }
                    onOpenDetail={setSelectedProduct}
                  />

                  <CategoryFilterBar
                    activeCategory={activeCategory}
                    onSelect={handleSelectCategory}
                    counts={categoryCounts}
                  />

                  <div className="flex items-baseline justify-between px-1 pt-0.5">
                    <h2 className="font-heading text-xl font-bold uppercase tracking-wide text-[#141414]">
                      {activeCategory === 'todos'
                        ? 'Catálogo'
                        : CATEGORY_META[activeCategory].label}
                    </h2>
                    <span
                      className="text-xs font-medium tabular-nums"
                      style={{ color: activeAccentColor }}
                    >
                      {filteredProducts.length}{' '}
                      {filteredProducts.length === 1 ? 'prenda' : 'prendas'}
                    </span>
                  </div>

                  <motion.div layout className="grid grid-cols-2 gap-3">
                    <AnimatePresence mode="popLayout">
                      {filteredProducts.map((product, index) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          quantity={quantityByProduct[product.id] ?? 0}
                          index={index}
                          onIncrement={handleIncrementFromCard}
                          onDecrement={handleDecrementFromCard}
                          onOpenDetail={setSelectedProduct}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>

                  <TotalSummaryCard
                    itemCount={totalItemCount}
                    subtotal={subtotal}
                    discountRate={discountRate}
                    discountAmount={discountAmount}
                    total={totalAfterDiscount}
                    onSelectDiscount={setDiscountRate}
                    onGoToCart={() => handleSelectTab('carrito')}
                  />
                </motion.div>
              )}

              {activeTab === 'productos' && (
                <motion.div
                  key="tab-productos"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="px-1">
                    <h1 className="font-display text-3xl uppercase leading-none tracking-tight text-[#141414]">
                      Productos
                    </h1>
                    <p className="mt-1 text-xs text-[#666660]">
                      Explora la colección completa por categoría.
                    </p>
                  </div>

                  {/* Clean search input */}
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7A74]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar franela, cargo, zapato..."
                      aria-label="Buscar productos"
                      className="min-h-[44px] w-full rounded-2xl bg-white pl-10 pr-10 text-sm text-[#141414] shadow-sm placeholder:text-[#8E8E88] focus:outline-none focus:ring-2 focus:ring-[#141414]/25"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Limpiar búsqueda"
                        className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#7A7A74] hover:bg-[#F4F4F2]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <CategoryFilterBar
                    activeCategory={activeCategory}
                    onSelect={handleSelectCategory}
                    counts={categoryCounts}
                  />

                  {filteredProducts.length > 0 ? (
                    <motion.div layout className="grid grid-cols-2 gap-3">
                      <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product, index) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            quantity={quantityByProduct[product.id] ?? 0}
                            index={index}
                            onIncrement={handleIncrementFromCard}
                            onDecrement={handleDecrementFromCard}
                            onOpenDetail={setSelectedProduct}
                          />
                        ))}
                      </AnimatePresence>
                    </motion.div>
                  ) : (
                    <div className="rounded-3xl bg-white px-5 py-10 text-center">
                      <p className="font-heading text-base font-bold uppercase text-[#141414]">
                        Sin resultados
                      </p>
                      <p className="mt-1 text-xs text-[#666660]">
                        Prueba con otro término o selecciona «Todos».
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setActiveCategory('todos');
                        }}
                        className="mt-4 min-h-[40px] rounded-xl bg-[#141414] px-4 font-heading text-xs font-bold uppercase tracking-wider text-white"
                      >
                        Ver todo
                      </button>
                    </div>
                  )}

                  <TotalSummaryCard
                    itemCount={totalItemCount}
                    subtotal={subtotal}
                    discountRate={discountRate}
                    discountAmount={discountAmount}
                    total={totalAfterDiscount}
                    onSelectDiscount={setDiscountRate}
                    onGoToCart={() => handleSelectTab('carrito')}
                  />
                </motion.div>
              )}

              {activeTab === 'carrito' && (
                <motion.div
                  key="tab-carrito"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <CartDrawerView
                    items={cartRows}
                    subtotal={subtotal}
                    discountRate={discountRate}
                    discountAmount={discountAmount}
                    onSelectDiscount={setDiscountRate}
                    onIncrementItem={handleIncrementCartItem}
                    onDecrementItem={handleDecrementCartItem}
                    onRemoveItem={handleRemoveCartItem}
                    onClearCart={handleClearCart}
                    onBrowseProducts={() => handleSelectTab('productos')}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Fixed bottom navigation bar inside mobile frame */}
          <BottomNavBar
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            cartCount={displayedCartCount}
            cartBounceSignal={cartBounceSignal}
            cartButtonRef={cartButtonRef}
          />
        </div>

        {/* Fixed full-viewport overlay for true 2-axis parabolic fly-to-cart clones */}
        <FlyToCartLayer clones={flyingClones} onArrive={handleCloneArrive} />

        {/* Product Detail slide-up sheet */}
        <ProductDetailSheet
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addProductToCart}
        />
      </div>
    </MotionConfig>
  );
}
