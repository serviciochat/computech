import { useEffect } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { Home, LayoutGrid, ShoppingBag } from 'lucide-react';
import type { ViewTab } from '../types';

interface BottomNavBarProps {
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  cartCount: number;
  cartBounceSignal: number;
  cartButtonRef: React.RefObject<HTMLButtonElement | null>;
}

const TABS: { id: ViewTab; label: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'productos', label: 'Productos' },
  { id: 'carrito', label: 'Carrito' },
];

export function BottomNavBar({
  activeTab,
  onSelectTab,
  cartCount,
  cartBounceSignal,
  cartButtonRef,
}: BottomNavBarProps) {
  const iconControls = useAnimationControls();

  useEffect(() => {
    if (cartBounceSignal === 0) return;
    iconControls.start({
      scale: [1, 1.42, 0.88, 1.16, 1],
      rotate: [0, -14, 11, -5, 0],
      y: [0, -4, 1, -1, 0],
      transition: {
        duration: 0.56,
        ease: [0.22, 1, 0.36, 1],
      },
    });
  }, [cartBounceSignal, iconControls]);

  return (
    <nav
      className="shrink-0 border-t border-black/8 bg-white/95 px-3 pt-2 backdrop-blur-md pb-safe"
      aria-label="Navegación principal"
    >
      <div className="grid grid-cols-3 gap-1">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const isCart = tab.id === 'carrito';

          return (
            <button
              key={tab.id}
              ref={isCart ? cartButtonRef : undefined}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[52px] flex-col items-center justify-center rounded-2xl px-2 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]/30 ${
                isActive ? 'text-[#141414]' : 'text-[#7A7A74] hover:text-[#141414]'
              }`}
            >
              {/* Active tab sliding capsule */}
              {isActive && (
                <motion.span
                  layoutId="bottom-nav-indicator"
                  className="absolute inset-0 rounded-2xl bg-[#F4F4F2]"
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 32,
                  }}
                />
              )}

              {/* Flash ring pulse when flying clone lands on Cart */}
              {isCart && (
                <AnimatePresence>
                  {cartBounceSignal > 0 && (
                    <motion.span
                      key={cartBounceSignal}
                      initial={{ scale: 0.55, opacity: 0.9 }}
                      animate={{ scale: 1.9, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.52, ease: 'easeOut' }}
                      className="pointer-events-none absolute top-1 h-10 w-10 rounded-full border-2 border-[#B84122] bg-[#B84122]/15"
                      aria-hidden="true"
                    />
                  )}
                </AnimatePresence>
              )}

              <div className="relative z-10 flex items-center justify-center">
                {tab.id === 'inicio' && (
                  <Home
                    className="h-[22px] w-[22px]"
                    strokeWidth={isActive ? 2.4 : 1.9}
                  />
                )}
                {tab.id === 'productos' && (
                  <LayoutGrid
                    className="h-[22px] w-[22px]"
                    strokeWidth={isActive ? 2.4 : 1.9}
                  />
                )}
                {isCart && (
                  <motion.div animate={iconControls} className="relative flex items-center justify-center">
                    <ShoppingBag
                      className="h-[22px] w-[22px]"
                      strokeWidth={isActive ? 2.4 : 1.9}
                    />
                    <AnimatePresence mode="popLayout" initial={false}>
                      {cartCount > 0 && (
                        <motion.span
                          key={cartCount}
                          initial={{ y: 10, scale: 0.45, opacity: 0 }}
                          animate={{ y: 0, scale: 1, opacity: 1 }}
                          exit={{ y: -10, scale: 0.45, opacity: 0 }}
                          transition={{
                            type: 'spring',
                            stiffness: 520,
                            damping: 22,
                          }}
                          className="absolute -right-2.5 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#B84122] px-1 font-heading text-[10px] font-bold leading-none text-white shadow-sm tabular-nums"
                        >
                          {cartCount}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </div>

              <span
                className={`relative z-10 mt-1 text-[10px] font-semibold uppercase tracking-[0.06em] ${
                  isActive ? 'text-[#141414]' : 'text-[#7A7A74]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
