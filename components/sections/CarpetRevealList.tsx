'use client';

import { motion } from 'framer-motion';
import { RevealImageList } from '../ui/reveal-images';
import GrainOverlay from '../ui/GrainOverlay';

export default function CarpetRevealList() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/bg-haveli.jpg"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <GrainOverlay opacity={0.03} />

      <div className="relative z-20 flex flex-col md:flex-row items-stretch min-h-screen px-8 md:px-16 py-24 gap-12 md:gap-20 max-w-7xl mx-auto">
        {/* Left column (55%) — Reveal list */}
        <motion.div
          className="md:w-[55%]"
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-cormorant tracking-[0.4em] text-saffron/60 text-sm uppercase mb-8">
            — Explore by Tradition —
          </p>
          <RevealImageList />
        </motion.div>

        {/* Right column (45%) — Editorial sticky */}
        <motion.div
          className="md:w-[45%] md:sticky md:top-24 md:self-start flex flex-col gap-8"
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative ornate SVG medallion */}
          <div className="absolute -right-8 -top-8 pointer-events-none select-none opacity-[0.08] hidden md:block">
            <svg width="280" height="280" viewBox="0 0 280 280">
              <path d="M140 10L270 140L140 270L10 140Z" fill="none" stroke="#8B1A1A" strokeWidth="1.5" />
              <path d="M140 40L240 140L140 240L40 140Z" fill="none" stroke="#8B1A1A" strokeWidth="1" />
              <path d="M140 70L210 140L140 210L70 140Z" fill="none" stroke="#8B1A1A" strokeWidth="0.7" />
              <path d="M140 95L185 140L140 185L95 140Z" fill="#8B1A1A" fillOpacity="0.1" stroke="#8B1A1A" strokeWidth="0.5" />
              <circle cx="140" cy="140" r="6" fill="none" stroke="#8B1A1A" strokeWidth="0.5" />
            </svg>
          </div>

          <div className="relative z-10">
            <h3 className="font-playfair text-4xl italic text-ivory mb-6">
              Three Traditions. One Legacy.
            </h3>
            <div className="w-16 h-px bg-saffron mb-6" />
            <p className="font-cormorant text-lg text-ivory/60 leading-relaxed">
              From the high valleys of Kashmir to the sun-baked courts of
              Rajasthan, each tradition carries centuries of unbroken knowledge.
              Hover to glimpse the heritage.
              From the high valleys of Kashmir to the sun-baked courts of Rajasthan, each tradition carries centuries of unbroken knowledge. Hover to glimpse the heritage.From the high valleys of Kashmir to the sun-baked courts of Rajasthan, each tradition carries centuries of unbroken knowledge. Hover to glimpse the heritage.From the high valleys of Kashmir to the sun-baked courts of Rajasthan, each tradition carries centuries of unbroken knowledge. Hover to glimpse the heritage.




              
            </p>
            <p className="font-cormorant text-sm tracking-[0.3em] text-saffron/50 uppercase mt-8">
              5 traditions · 600+ years · 1 family
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}