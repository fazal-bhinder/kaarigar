'use client';

import { motion } from 'framer-motion';
import GrainOverlay from '../ui/GrainOverlay';
import OrnateButton from '../ui/OrnateButton';
import SectionReveal from '../ui/SectionReveal';

/* ── Quote line animation ───────────────────────────────────── */
const lineSlide = {
  hidden: { x: -40, opacity: 0 },
  visible: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: { duration: 0.9, delay: i * 0.25, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ── Steps ──────────────────────────────────────────────────── */
const steps = [
  { n: '01', title: 'Choose Your Size', desc: 'From prayer mat to palatial' },
  { n: '02', title: 'Select the Pattern', desc: 'Or bring your own design' },
  { n: '03', title: 'Pick Your Palette', desc: 'Natural dyes, your colours' },
  { n: '04', title: 'Receive Your Heirloom', desc: 'Delivered in 4–6 months' },
];

/* ── Trellis SVG ────────────────────────────────────────────── */
function TrellisDecor() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.15] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="trellis-cot" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M25 0L50 25L25 50L0 25Z" fill="none" stroke="#9B2A2A" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#trellis-cot)" />
    </svg>
  );
}

export default function CustomOrderTeaser() {
  return (
    <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 overflow-hidden">
      {/* ─── Left panel: Quote ─────────────────────────────── */}
      <div className="relative bg-crimson overflow-hidden">
        <TrellisDecor />
        <GrainOverlay opacity={0.05} />

        {/* Content anchored bottom-left */}
        <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-16 pb-16 md:pb-20 z-20">
          <p className="font-cormorant text-saffron/60 text-xs tracking-[0.4em] uppercase mb-8">
            — Commission a Piece —
          </p>

          {['We don\u2019t', 'export carpets.', 'We export', 'heirlooms.'].map((line, i) => (
            <motion.p
              key={i}
              className={`font-playfair text-[clamp(1.8rem,3.5vw,3.5rem)] leading-[1.15] italic ${
                i === 3 ? 'text-gold' : 'text-ivory'
              }`}
              custom={i}
              variants={lineSlide}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              {line}
            </motion.p>
          ))}

          <p className="font-cormorant text-ivory/20 text-xs tracking-[0.3em] uppercase mt-16">
            Est. Mughal Era
          </p>
        </div>
      </div>

      {/* ─── Right panel: Commission flow ──────────────────── */}
      <div className="relative bg-ivory overflow-hidden">
        <GrainOverlay opacity={0.05} />

        <div className="relative z-20 flex flex-col justify-center px-10 md:px-16 py-20 md:py-0 min-h-screen">
          <SectionReveal>
            <h3 className="font-playfair text-4xl md:text-5xl text-crimson mb-1 leading-tight">
              Begin Your
            </h3>
            <h3 className="font-playfair text-4xl md:text-5xl text-crimson italic mb-6 leading-tight">
              Commission
            </h3>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <p className="font-cormorant text-indigo/70 text-lg leading-relaxed mb-12 max-w-sm">
              Every piece begins with a conversation. Tell us your vision — we&apos;ll
              weave it into permanence.
            </p>
          </SectionReveal>

          {/* Vertical steps */}
          <SectionReveal delay={0.2}>
            <div className="relative ml-1">
              {/* Connecting vertical dotted line */}
              <div className="absolute left-[1.25rem] top-0 bottom-0 w-px border-l border-dashed border-crimson/15" />

              {steps.map((s) => (
                <div key={s.n} className="relative flex items-start gap-6 mb-8">
                  <div className="relative z-10 w-10 h-10 rounded-full border border-crimson flex items-center justify-center bg-ivory flex-shrink-0">
                    <span className="font-playfair text-crimson text-sm">{s.n}</span>
                  </div>
                  <div className="pt-1">
                    <p className="font-playfair text-xl text-indigo mb-1">{s.title}</p>
                    <p className="font-cormorant text-indigo/50 text-base">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.35}>
            <div className="mt-4">
              <OrnateButton variant="filled">Begin Your Commission</OrnateButton>
            </div>
            <p className="font-cormorant text-indigo/30 text-xs tracking-[0.3em] mt-6">
              No commitment required to enquire
            </p>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
