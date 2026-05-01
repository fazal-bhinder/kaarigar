'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface OrnateDividerProps {
  color?: string;
  className?: string;
}

export default function OrnateDivider({ color = '#D4890A', className = '' }: OrnateDividerProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const w = 900;
  const count = 15;
  const sp = w / (count + 1);

  return (
    <motion.svg
      ref={ref}
      viewBox={`0 0 ${w} 20`}
      className={`mx-auto w-full max-w-4xl h-5 ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Center line */}
      <motion.line
        x1="0" y1="10" x2={w} y2="10"
        stroke={color} strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Diamond chain */}
      {Array.from({ length: count }).map((_, i) => {
        const cx = sp * (i + 1);
        return (
          <motion.path
            key={i}
            d={`M${cx} 4L${cx + 6} 10L${cx} 16L${cx - 6} 10Z`}
            fill="none" stroke={color} strokeWidth="0.8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.2, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}
      {/* Center accent */}
      <motion.path
        d={`M${w / 2} 2L${w / 2 + 8} 10L${w / 2} 18L${w / 2 - 8} 10Z`}
        fill={color} fillOpacity="0.12" stroke={color} strokeWidth="0.8"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={{ duration: 1.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.svg>
  );
}
