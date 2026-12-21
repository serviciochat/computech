import { useRef } from 'react';
import { motion } from 'framer-motion';
import type { FlyingClone } from '../types';

interface FlyToCartLayerProps {
  clones: FlyingClone[];
  onArrive: (id: string) => void;
}

const FLIGHT_DURATION = 0.72;

function FlyingCloneItem({
  clone,
  onArrive,
}: {
  clone: FlyingClone;
  onArrive: (id: string) => void;
}) {
  const arrivedRef = useRef(false);
  const visualSize = Math.min(Math.max(clone.startSize, 74), 104);
  const half = visualSize / 2;

  // Parabolic arc height rises distinctly above the higher of start/target
  const basePeak = Math.min(clone.startY, clone.targetY) - Math.max(125, Math.abs(clone.targetY - clone.startY) * 0.38);
  const arcPeakY = Math.max(44, basePeak);

  const handleComplete = () => {
    if (!arrivedRef.current) {
      arrivedRef.current = true;
      onArrive(clone.id);
    }
  };

  return (
    // Axis 1 (X): Smooth horizontal ease-in-out glide to cart icon center
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
      initial={{ x: clone.startX - half }}
      animate={{ x: clone.targetX - half }}
      transition={{
        duration: FLIGHT_DURATION,
        ease: [0.45, 0.05, 0.55, 0.95],
      }}
    >
      {/* Axis 2 (Y) + Scale + Rotation: True upward jump arc before dropping into the cart */}
      <motion.div
        className="will-change-transform"
        initial={{
          y: clone.startY - half,
          scale: 1,
          rotate: 0,
          opacity: 1,
        }}
        animate={{
          y: [clone.startY - half, arcPeakY - half, clone.targetY - half],
          scale: [1, 1.25, 0.35],
          rotate: [0, -14, 12],
          opacity: [1, 1, 0.92, 0.2],
        }}
        transition={{
          y: {
            duration: FLIGHT_DURATION,
            times: [0, 0.36, 1],
            ease: ['easeOut', 'easeIn'],
          },
          scale: {
            duration: FLIGHT_DURATION,
            times: [0, 0.36, 1],
            ease: 'easeInOut',
          },
          rotate: {
            duration: FLIGHT_DURATION,
            times: [0, 0.38, 1],
            ease: 'easeInOut',
          },
          opacity: {
            duration: FLIGHT_DURATION,
            times: [0, 0.68, 0.9, 1],
            ease: 'linear',
          },
        }}
        onAnimationComplete={handleComplete}
      >
        <div
          className="overflow-hidden rounded-2xl bg-[#EAEAE6] p-1 shadow-[0_18px_36px_rgba(0,0,0,0.22)] ring-2 ring-white"
          style={{
            width: visualSize,
            height: visualSize,
            boxShadow: `0 18px 36px -6px rgba(0,0,0,0.25), 0 0 0 2px #FFFFFF, 0 0 0 4px ${clone.accentColor}40`,
          }}
        >
          <img
            src={clone.image}
            alt={clone.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full rounded-xl object-cover"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function FlyToCartLayer({ clones, onArrive }: FlyToCartLayerProps) {
  if (clones.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      {clones.map((clone) => (
        <FlyingCloneItem key={clone.id} clone={clone} onArrive={onArrive} />
      ))}
    </div>
  );
}
