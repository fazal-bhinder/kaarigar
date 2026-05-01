'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import GrainOverlay from '../ui/GrainOverlay';
import OrnateDivider from '../ui/OrnateDivider';

/* ── Counter hook ───────────────────────────────────────────── */
function useCounter(target: number, active: boolean, duration = 2200): number {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return val;
}

/* ── Stats data ─────────────────────────────────────────────── */
const stats = [
  { display: '3rd', target: 3, isText: true, label: 'GENERATION', sub: 'Weavers in an unbroken line' },
  { display: '60+', target: 60, isText: false, suffix: '+', label: 'YEARS OF CRAFT', sub: 'Since our founding' },
  { display: '600K+', target: 8200, isText: false, suffix: '', label: 'KNOTS / M²', sub: 'In a single Kashmir carpet' },
  { display: '5yr', target: 5, isText: false, suffix: 'yr', label: 'GUARANTEE', sub: 'Every piece, an heirloom' },
];

/* ── Counter cell ───────────────────────────────────────────── */
function StatCell({ stat, idx }: { stat: typeof stats[0]; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const count = useCounter(stat.target, inView && !stat.isText);

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col items-center text-center py-16 px-6 md:px-12 ${idx > 0 ? 'md:border-l md:border-crimson/15' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="font-playfair text-[4.5rem] leading-none font-black text-crimson"
        initial={{ opacity: stat.isText ? 0 : undefined }}
        animate={inView && stat.isText ? { opacity: 1 } : undefined}
        transition={{ duration: 0.8 }}
      >
        {stat.isText ? stat.display : `${count.toLocaleString()}${stat.suffix || ''}`}
      </motion.span>
      <span className="font-cormorant text-indigo text-base tracking-[0.3em] uppercase mt-4">
        {stat.label}
      </span>
      <span className="font-cormorant text-indigo/40 text-sm mt-2">
        {stat.sub}
      </span>
    </motion.div>
  );
}

export default function HeritageNumbers() {
  return (
    <section className="relative bg-ivory min-h-[80vh] overflow-hidden">
      <GrainOverlay opacity={0.05} />

      {/* Massive background watermark */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-playfair text-[22vw] text-crimson/5 font-black whitespace-nowrap pointer-events-none select-none">
        KAARĪGAR
      </span>

      <div className="relative z-20 flex flex-col items-center justify-center py-32 px-8 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          className="font-cormorant tracking-[0.5em] text-crimson/40 text-sm uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          — By The Numbers —
        </motion.p>

        {/* Headline */}
        <motion.h2
          className="font-playfair text-5xl md:text-6xl text-crimson text-center mb-4 italic"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          The Weight of Our Legacy
        </motion.h2>

        <div className="mb-20 mt-6">
          <OrnateDivider color="#8B1A1A" />
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 w-full">
          {stats.map((s, i) => (
            <StatCell key={s.label} stat={s} idx={i} />
          ))}
        </div>

        <div className="mt-20">
          <OrnateDivider color="#8B1A1A" />
        </div>

        <motion.p
          className="font-cormorant text-indigo/40 text-center text-sm tracking-[0.3em] mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Each number is a life&apos;s work.
        </motion.p>
      </div>
    </section>
  );
}
