'use client';

import { useRef, useState, useLayoutEffect, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useIsMobile } from '@/lib/useMediaQuery';
import GrainOverlay from '../ui/GrainOverlay';

/* ── Card data ──────────────────────────────────────────────── */
const cards = [
  { title: 'The Wool', stat: '2,400', statSuffix: 'm', statLabel: 'altitude', desc: 'Hand-combed Pashmina from Kashmir highlands', bg: '#0D0D30' },
  { title: 'The Dye', stat: '0', statSuffix: '', statLabel: 'synthetics', desc: 'Pomegranate rind, indigo leaf, saffron threads', bg: '#1A0A0A' },
  { title: 'The Loom', stat: '10,000', statSuffix: '', statLabel: 'threads', desc: 'Each warp thread set by memory, not measure', bg: '#0D0D30' },
  { title: 'The Knot', stat: '600,000', statSuffix: '', statLabel: '/ m²', desc: 'Persian Senneh knot, tied one by one', bg: '#1A0A0A' },
  { title: 'The Clip', stat: '3', statSuffix: 'mm', statLabel: 'exact', desc: 'Pile height shaped with curved ancestral scissors', bg: '#0D0D30' },
  { title: 'The Wash', stat: '72', statSuffix: '', statLabel: 'hours', desc: 'River-finished under open sky', bg: '#1A0A0A' },
  { title: 'The Carpet', stat: '6', statSuffix: '', statLabel: 'months', desc: 'One carpet. One family. One season of devotion.', bg: 'linear-gradient(135deg, #1A1A4E 0%, #8B1A1A 100%)' },
];

/* ── Animated counter ───────────────────────────────────────── */
function AnimatedStat({ value, suffix, active }: { value: string; suffix: string; active: boolean }) {
  const num = parseInt(value.replace(/[^0-9]/g, ''), 10);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active || isNaN(num)) return;
    const dur = 1800;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / dur, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * num));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, num]);

  return (
    <span className="font-playfair text-[3rem] font-black text-saffron leading-none">
      {active ? count.toLocaleString() : '0'}{suffix}
    </span>
  );
}

export default function HowItsMade() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const isMobile = useIsMobile();

  // GSAP: horizontal scroll
  useLayoutEffect(() => {
    if (typeof window === 'undefined' || isMobile) return;
    let ctx: ReturnType<typeof import('gsap').default.context> | undefined;
    const init = async () => {
      const gsapModule = await import('gsap');
      const gsap = gsapModule.default || gsapModule;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);
      if (!trackRef.current || !outerRef.current) return;
      ctx = gsap.context(() => {
        gsap.to(trackRef.current, {
          x: () => -(trackRef.current!.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5,
            onUpdate: (self) => setActiveIdx(Math.round(self.progress * (cards.length - 1))),
          },
        });
      });
    };
    const timer = setTimeout(init, 250);
    return () => { clearTimeout(timer); ctx?.revert(); };
  }, [isMobile]);

  // Mobile: drag carousel
  if (isMobile) {
    return (
      <section className="relative bg-obsidian py-24 px-4 overflow-hidden">
        <GrainOverlay opacity={0.03} />
        <h2 className="relative z-20 font-playfair text-4xl italic text-ivory text-center mb-12">How It&apos;s Made</h2>
        <div className="relative z-20 overflow-hidden">
          <motion.div className="flex gap-4" drag="x" dragConstraints={{ left: -(cards.length - 1) * 280, right: 0 }}>
            {cards.map((c, i) => (
              <div key={c.title} className="min-w-[80vw] p-8 flex flex-col" style={{ background: c.bg }}>
                <p className="font-cormorant text-sm tracking-[0.5em] text-saffron uppercase mb-3">STAGE {String(i + 1).padStart(2, '0')} / 07</p>
                <h3 className="font-playfair text-3xl italic text-ivory mb-3">{c.title}</h3>
                <span className="font-playfair text-3xl font-black text-saffron mb-1">{c.stat}{c.statSuffix}</span>
                <span className="font-cormorant text-ivory/40 text-sm tracking-widest uppercase mb-4">{c.statLabel}</span>
                <p className="font-cormorant text-ivory/60 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section ref={outerRef} className="h-[700vh] relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div ref={trackRef} className="flex h-full" style={{ width: `${cards.length * 100}vw` }}>
          {cards.map((c, i) => {
            const isOdd = i % 2 === 0;
            return (
              <div
                key={c.title}
                className="w-screen h-screen relative overflow-hidden"
                style={{ background: c.bg }}
              >
                <GrainOverlay opacity={0.04} />

                {/* Large background number */}
                <span className="absolute bottom-0 right-0 font-playfair text-[40vw] font-black text-ivory/[0.04] leading-none pointer-events-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Thin horizontal rule across full width at 40% */}
                <div className="absolute top-[40%] left-0 right-0 h-px bg-ivory/[0.06]" />

                {/* Content block */}
                <div className={`relative z-20 h-full flex items-center ${isOdd ? 'justify-start pl-16 md:pl-24' : 'justify-end pr-16 md:pr-24'}`}>
                  <div className="max-w-lg">
                    <p className="font-cormorant text-sm tracking-[0.5em] text-saffron uppercase mb-4">
                      STAGE {String(i + 1).padStart(2, '0')} / 07
                    </p>
                    <h3 className="font-playfair text-[clamp(2.5rem,5vw,5rem)] italic text-ivory leading-tight mb-6">
                      {c.title}
                    </h3>
                    <div className="mb-2">
                      <AnimatedStat value={c.stat} suffix={c.statSuffix} active={activeIdx === i} />
                    </div>
                    <p className="font-cormorant text-ivory/40 text-sm tracking-[0.3em] uppercase mb-6">
                      {c.statLabel}
                    </p>
                    <p className="font-cormorant text-xl text-ivory/[0.65] leading-relaxed max-w-md">
                      {c.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4">
          <div className="w-12 h-px bg-saffron/30" />
          <span className="font-cormorant text-ivory/30 text-sm tracking-[0.3em]">
            {String(activeIdx + 1).padStart(2, '0')} / 07
          </span>
          <div className="w-12 h-px bg-saffron/30" />
        </div>
      </div>
    </section>
  );
}
