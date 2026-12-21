import { motion } from 'framer-motion';
import { CATEGORY_META } from '../data/products';
import type { CategoryId } from '../types';

interface CategoryFilterBarProps {
  activeCategory: CategoryId;
  onSelect: (category: CategoryId) => void;
  counts: Record<CategoryId, number>;
}

const CATEGORIES: CategoryId[] = ['todos', 'laptop', 'telefono', 'audifono'];

export function CategoryFilterBar({
  activeCategory,
  onSelect,
  counts,
}: CategoryFilterBarProps) {
  return (
    <div
      className="flex items-center gap-1.5 rounded-2xl bg-[#E7E7E3] p-1.5"
      role="tablist"
      aria-label="Categorías de productos"
    >
      {CATEGORIES.map((category) => {
        const meta = CATEGORY_META[category];
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`relative flex min-h-[42px] flex-1 items-center justify-center gap-1 rounded-xl px-2 text-xs font-semibold tracking-tight whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]/40 ${
              isActive ? 'text-white' : 'text-[#444440] hover:text-[#141414]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="category-active-pill"
                className="absolute inset-0 rounded-xl shadow-sm"
                style={{ backgroundColor: meta.color }}
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 32,
                }}
              />
            )}
            <span className="relative z-10 font-heading text-[13px] uppercase tracking-wider">
              {meta.label}
            </span>
            <span
              className={`relative z-10 text-[10px] font-medium tabular-nums ${
                isActive ? 'text-white/75' : 'text-[#6A6A64]'
              }`}
            >
              {counts[category]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
