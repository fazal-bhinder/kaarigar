'use client';

import { motion } from 'framer-motion';
import { DynamicFrameLayout } from '../ui/dynamic-frame-layout';
import GrainOverlay from '../ui/GrainOverlay';

/* ── 9 carpet frames for 3×3 grid ───────────────────────────── */
const carpetFrames = [
  { id: 'mughal-red', src: 'https://i.pinimg.com/736x/e0/7e/81/e07e8195f8e80effb2568daf75ed21dd.jpg', alt: 'Mughal Red', title: 'Mughal Red', defaultPos: { x: 0, y: 0 } },
  { id: 'kashmir-blue', src: 'https://i.pinimg.com/736x/b9/fb/0d/b9fb0d961d28075164331fd462009797.jpg', alt: 'Kashmir Blue', title: 'Kashmir Blue', defaultPos: { x: 4, y: 0 } },
  { id: 'agra-gold', src: 'https://i.pinimg.com/736x/18/1b/81/181b81572e7ab64fc246ab23f16f3d7c.jpg', alt: 'Agra Gold', title: 'Agra Gold', defaultPos: { x: 8, y: 0 } },
  { id: 'persian-indigo', src: 'https://i.pinimg.com/736x/d6/6f/43/d66f433ed95fe781e400505225c46860.jpg', alt: 'Persian Indigo', title: 'Persian Indigo', defaultPos: { x: 0, y: 4 } },
  { id: 'silk-ivory', src: 'https://i.pinimg.com/736x/e6/7a/86/e67a860eb6d13b65ead625f02a44e7b1.jpg', alt: 'Silk Ivory', title: 'Silk Ivory', defaultPos: { x: 4, y: 4 } },
  { id: 'rajasthani-ochre', src: 'https://i.pinimg.com/736x/b0/bc/f5/b0bcf57233a5dabdb5a3f64b731b8c7d.jpg', alt: 'Rajasthani Ochre', title: 'Rajasthani Ochre', defaultPos: { x: 8, y: 4 } },
  { id: 'sozni-crimson', src: 'https://i.pinimg.com/736x/0b/bd/08/0bbd0857051a92ca4e784c7086aae02d.jpg', alt: 'Sozni Crimson', title: 'Sozni Crimson', defaultPos: { x: 0, y: 8 } },
  { id: 'jaipur-saffron', src: 'https://i.pinimg.com/1200x/92/3e/94/923e9455c343d477911cb053a6518ed5.jpg', alt: 'Jaipur Saffron', title: 'Jaipur Saffron', defaultPos: { x: 4, y: 8 } },
  { id: 'tabriz-emerald', src: 'https://i.pinimg.com/736x/85/52/24/855224986dc0a70b0f1dfe690cde184e.jpg', alt: 'Tabriz Emerald', title: 'Tabriz Emerald', defaultPos: { x: 8, y: 8 } },
];

/* ── Marquee text ───────────────────────────────────────────── */
const MARQUEE = 'KASHMIRI WOOL · PERSIAN KNOTS · SOZNI EMBROIDERY · MUGHAL PATTERNS · NATURAL DYE · HAND WOVEN · SIX CENTURIES · ';

export default function CarpetGrid() {
  return (
    <section className="relative bg-obsidian min-h-screen pt-24 pb-0 overflow-hidden">
      <GrainOverlay opacity={0.03} />

      {/* ─── Header ─────────────────────────────────────────── */}
      <div className="relative z-20 px-8 md:px-16 mb-12">
        <p className="font-cormorant tracking-[0.4em] text-saffron/50 text-sm uppercase mb-6">
          — The Living Archive —
        </p>

        {/* Split headline */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-2">
          <motion.span
            className="font-playfair text-[clamp(2rem,6vw,6rem)] text-ivory/30 font-black italic leading-none"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            The
          </motion.span>
          <motion.span
            className="font-playfair text-[clamp(3rem,8vw,9rem)] text-ivory font-black leading-none"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Collection
          </motion.span>
          <motion.span
            className="font-cormorant text-[clamp(1.5rem,6vw,5rem)] text-saffron/20 font-black leading-none"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            2024
          </motion.span>
        </div>

        {/* Full-width saffron line */}
        <motion.div
          className="w-full h-px bg-saffron/30 mt-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
        />
      </div>

      {/* ─── Grid ───────────────────────────────────────────── */}
      <div className="relative z-20 h-[85vh] w-full">
        <DynamicFrameLayout
          frames={carpetFrames}
          columns={3}
          rows={3}
          hoverSize={7}
          gapSize={2}
        />
      </div>

      {/* ─── Marquee ticker ─────────────────────────────────── */}
      <div className="relative z-20 border-t border-ivory/5 bg-obsidian py-6 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="font-cormorant text-ivory/20 text-sm tracking-[0.3em] uppercase mx-0"
            >
              {MARQUEE}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
