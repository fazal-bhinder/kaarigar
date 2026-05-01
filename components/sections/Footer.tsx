'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import GrainOverlay from '../ui/GrainOverlay';
import SectionReveal from '../ui/SectionReveal';

/* ── Nav links ──────────────────────────────────────────────── */
const links = ['Collection', 'Heritage', 'Craft', 'Commission', 'About', 'Contact'];

/* ── Animated ornate top border ─────────────────────────────── */
function OrnateTopBorder() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const w = 1400;
  const count = 24;
  const sp = w / count;

  return (
    <svg ref={ref} viewBox={`0 0 ${w} 28`} className="w-full h-7" preserveAspectRatio="none">
      <motion.line
        x1="0" y1="14" x2={w} y2="14"
        stroke="#D4890A" strokeWidth="1"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 2, ease: 'easeInOut' }}
      />
      {Array.from({ length: count }).map((_, i) => {
        const cx = sp * (i + 0.5);
        return (
          <motion.path
            key={i}
            d={`M${cx} 6L${cx + 8} 14L${cx} 22L${cx - 8} 14Z`}
            fill="none" stroke="#D4890A" strokeWidth="0.7"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 0.5 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.5, delay: 0.04 * i, ease: 'easeInOut' }}
          />
        );
      })}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-obsidian pt-0 pb-16">
      <GrainOverlay opacity={0.03} />

      {/* Ornate SVG border */}
      <OrnateTopBorder />

      {/* 3-col grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-8 md:px-20 py-20 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 border-b border-ivory/10">
        {/* Brand */}
        <SectionReveal>
          <h3 className="font-playfair text-3xl italic text-ivory mb-4">KAARĪGAR</h3>
          <p className="text-ivory/50 font-cormorant text-sm leading-relaxed">
            Where six centuries of Mughal artistry meet the hands of master
            weavers. Each carpet is not merely crafted — it is composed, like
            music in thread.
          </p>
          <p className="text-saffron/60 text-xs font-cormorant mt-6 tracking-[0.3em]">
            Est. in the tradition of the Mughals
          </p>
        </SectionReveal>

        {/* Nav */}
        <SectionReveal delay={0.1}>
          <nav className="space-y-4">
            {links.map((l) => (
              <a
                key={l}
                href="#"
                className="block font-cormorant text-base text-ivory/50 tracking-[0.15em] uppercase hover:text-saffron transition-colors duration-300 cursor-pointer"
              >
                {l}
              </a>
            ))}
          </nav>
        </SectionReveal>

        {/* Newsletter */}
        <SectionReveal delay={0.2}>
          <h4 className="font-playfair text-xl text-ivory mb-4">Join the Inner Circle</h4>
          <p className="font-cormorant text-sm text-ivory/40 mb-6 leading-relaxed">
            Receive exclusive previews of new collections, heritage stories, and
            invitations to private viewings.
          </p>
          <div className="flex border border-ivory/20">
            <input
              type="email"
              placeholder="Your email address"
              className="font-cormorant text-ivory bg-transparent px-4 py-3 placeholder:text-ivory/30 flex-1 outline-none text-sm"
            />
            <button className="bg-saffron text-obsidian px-6 font-cormorant tracking-[0.15em] uppercase text-sm hover:bg-gold transition-colors duration-300 cursor-pointer">
              Subscribe
            </button>
          </div>
        </SectionReveal>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 text-center font-cormorant text-ivory/30 text-sm py-8 px-8">
        Handwoven in India. Delivered to the World.
      </div>
    </footer>
  );
}
