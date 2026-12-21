import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedNumber({
  value,
  prefix = '$',
  decimals = 2,
  className = '',
}: AnimatedNumberProps) {
  const motionValue = useMotionValue(value);
  const [display, setDisplay] = useState(value.toFixed(decimals));
  const [pulseKey, setPulseKey] = useState(0);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const previous = prevValueRef.current;
    prevValueRef.current = value;

    if (Math.abs(previous - value) > 0.001) {
      setPulseKey((k) => k + 1);
    }

    const controls = animate(motionValue, value, {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(latest.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [value, decimals, motionValue]);

  return (
    <motion.span
      key={pulseKey}
      initial={pulseKey > 0 ? { scale: 1.07, y: -2 } : false}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`inline-block tabular-nums ${className}`}
    >
      {prefix}
      {display}
    </motion.span>
  );
}
