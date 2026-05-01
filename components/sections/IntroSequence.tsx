'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GrainOverlay from '../ui/GrainOverlay';
import OrnateButton from '../ui/OrnateButton';

/* ── Types ──────────────────────────────────────────────────── */
type Phase = 'fullscreen' | 'shrinking' | 'hero';

/* ── Corner ornament SVG ────────────────────────────────────── */
function CornerOrnament({ className }: { className: string }) {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" className={`absolute ${className}`}>
      <path d="M22 2L42 22L22 42L2 22Z" fill="none" stroke="#D4890A" strokeWidth="0.8" />
      <path d="M22 10L34 22L22 34L10 22Z" fill="none" stroke="#D4890A" strokeWidth="0.5" />
      <path d="M22 16L28 22L22 28L16 22Z" fill="#D4890A" fillOpacity="0.12" stroke="#D4890A" strokeWidth="0.4" />
      <circle cx="22" cy="2" r="1.2" fill="#D4890A" />
      <circle cx="42" cy="22" r="1.2" fill="#D4890A" />
      <circle cx="22" cy="42" r="1.2" fill="#D4890A" />
      <circle cx="2" cy="22" r="1.2" fill="#D4890A" />
    </svg>
  );
}

/* ── Constants ──────────────────────────────────────────────── */
const SHRINK_EASE = [0.32, 0, 0.15, 1] as const;
const SHRINK_DURATION = 1.4;

/* Desktop target box */
const BOX_W = 540;
const BOX_H = 700;
const HERO_PAD_LEFT = 96; // px — matches lg:px-24
const HERO_PAD_TOP_OFFSET = -50; // tweak to visually center vertically

/* ── Hero content word reveal ───────────────────────────────── */
const wordContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const wordUp = {
  hidden: { y: '100%' },
  visible: { y: '0%', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function IntroSequence() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>('fullscreen');
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [winSize, setWinSize] = useState({ w: 1440, h: 900 });

  useEffect(() => {
    const update = () => {
      setIsMobile(window.innerWidth < 768);
      setWinSize({ w: window.innerWidth, h: window.innerHeight });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Video progress tracking
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      if (v.duration && isFinite(v.duration)) setProgress(v.currentTime / v.duration);
    };
    v.addEventListener('timeupdate', onTime);
    return () => v.removeEventListener('timeupdate', onTime);
  }, []);

  // Video end → start shrink
  const handleVideoEnd = useCallback(() => {
    setPhase('shrinking');
    setTimeout(() => {
      setPhase('hero');
      const v = videoRef.current;
      if (v) {
        v.loop = true;
        v.currentTime = 0;
        v.play().catch(() => { });
      }
    }, SHRINK_DURATION * 1000 + 100);
  }, []);

  // Skip on click during fullscreen
  const handleSkip = useCallback(() => {
    if (phase === 'fullscreen') {
      const v = videoRef.current;
      if (v) v.pause();
      handleVideoEnd();
    }
  }, [phase, handleVideoEnd]);

  /* ── Compute target position for the box ─────────────────── */
  const isFullscreen = phase === 'fullscreen';
  const isHero = phase === 'hero';
  const isLanded = phase === 'shrinking' || phase === 'hero';

  // Desktop: final box position (left-aligned in hero layout)
  const targetW = isMobile ? winSize.w * 0.92 : BOX_W;
  const targetH = isMobile ? winSize.w * 0.56 : BOX_H;
  const targetLeft = isMobile
    ? (winSize.w - targetW) / 2
    : HERO_PAD_LEFT;
  const targetTop = isMobile
    ? winSize.h * 0.15
    : Math.max(40, (winSize.h - targetH) / 2 + HERO_PAD_TOP_OFFSET);

  return (
    <section className="relative min-h-screen bg-obsidian overflow-hidden">
      <GrainOverlay opacity={0.04} />

      {/* ─── Background: haveli image (fades in during shrink) ─── */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isFullscreen ? 0 : 1 }}
        transition={{ duration: 1, delay: isFullscreen ? 0 : 0.3 }}
      >
        <img
          src="/images/bg-haveli.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'saturate(0.6) brightness(0.55)' }}
        />
        {/* Subtle dark edges only — no color tint */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 50%, transparent 20%, rgba(0,0,0,0.35) 100%)',
          }}
        />
      </motion.div>

      {/* ─── VIDEO BOX (fixed during fullscreen, absolute after) ─── */}
      <motion.div
        className="overflow-hidden"
        initial={false}
        style={{
          position: isFullscreen ? 'fixed' : 'absolute',
          zIndex: isFullscreen ? 50 : 20,
          boxShadow: isFullscreen
            ? 'none'
            : 'inset 0 0 60px rgba(212,137,10,0.12)',
        }}
        animate={{
          top: isFullscreen ? 0 : targetTop,
          left: isFullscreen ? 0 : targetLeft,
          width: isFullscreen ? winSize.w : targetW,
          height: isFullscreen ? winSize.h : targetH,
          borderRadius: isFullscreen ? 0 : 4,
        }}
        transition={{ duration: SHRINK_DURATION, ease: SHRINK_EASE }}
        onClick={isFullscreen ? handleSkip : undefined}
      >
        {/* Video */}
        <video
          ref={videoRef}
          src="/videos/opening_scene.mp4"
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnd}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Vignette overlay (fullscreen only) */}
        <AnimatePresence>
          {isFullscreen && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)',
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
          )}
        </AnimatePresence>

        {/* Brand overlay text (fullscreen only) */}
        <AnimatePresence>
          {isFullscreen && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-10"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <motion.h1
                className="font-playfair text-[13vw] italic tracking-[0.25em] text-ivory text-shadow-dark leading-none"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                KAARĪGAR
              </motion.h1>
              <motion.p
                className="font-cormorant text-2xl tracking-[0.3em] text-ivory/70 uppercase mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
              >
                Where every thread tells a story
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress bar (fullscreen only) */}
        {isFullscreen && (
          <div
            className="absolute bottom-0 left-0 h-[2px] bg-saffron z-20"
            style={{ width: `${progress * 100}%` }}
          />
        )}

        {/* Corner ornaments (visible after shrink starts) */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isFullscreen ? 0 : 1 }}
          transition={{ duration: 0.3, delay: isFullscreen ? 0 : 1.1 }}
        >
          <CornerOrnament className="top-[-22px] left-[-22px]" />
          <CornerOrnament className="top-[-22px] right-[-22px]" />
          <CornerOrnament className="bottom-[-22px] left-[-22px]" />
          <CornerOrnament className="bottom-[-22px] right-[-22px]" />
        </motion.div>
      </motion.div>

      {/* ─── Label + caption (below video box, visible after shrink) ─── */}
      <motion.div
        className="absolute z-20 text-center"
        style={{
          left: targetLeft,
          top: targetTop - 28,
          width: targetW,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLanded && !isFullscreen ? 1 : 0 }}
        transition={{ duration: 0.3, delay: isLanded ? 1.1 : 0 }}
      >
        <p className="font-cormorant tracking-[0.4em] uppercase text-saffron/60 text-xs">
          — A KAARĪGAR FILM —
        </p>
      </motion.div>

      <motion.div
        className="absolute z-20 text-center"
        style={{
          left: targetLeft,
          top: targetTop + targetH + 16,
          width: targetW,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHero ? 1 : 0 }}
        transition={{ duration: 0.6, delay: isHero ? 0.3 : 0 }}
      >
        <div className="w-12 h-px bg-saffron/40 mx-auto mb-3" />
        <p className="font-cormorant text-xs tracking-[0.3em] text-ivory/30 uppercase">
          The river that carries six centuries
        </p>
      </motion.div>

      {/* ─── HERO CONTENT (right side, appears after shrink) ─── */}
      <motion.div
        className="absolute z-20 flex flex-col px-6"
        style={{
          left: isMobile ? 24 : targetLeft + targetW + 80,
          top: isMobile ? targetTop + targetH + 100 : targetTop + 40,
          right: isMobile ? 24 : 80,
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{
          opacity: isHero ? 1 : 0,
          y: isHero ? 0 : 40,
        }}
        transition={{ duration: 1, delay: isHero ? 0.3 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Brand name */}
        <motion.div
          variants={wordContainer}
          initial="hidden"
          animate={isHero ? 'visible' : 'hidden'}
        >
          {['KAARĪGAR'].map((w, i) => (
            <span key={i} className="overflow-hidden inline-block">
              <motion.span
                className="inline-block font-playfair text-[clamp(3rem,8vw,7rem)] italic text-ivory text-shadow-gold leading-none"
                variants={wordUp}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.div
          className="mt-6 space-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHero ? 1 : 0 }}
          transition={{ duration: 0.8, delay: isHero ? 0.6 : 0 }}
        >
          <p className="font-cormorant text-2xl text-ivory/70 leading-relaxed">
            Carpets woven from six centuries of memory.
          </p>
          <p className="font-cormorant text-lg text-ivory/40 leading-relaxed">
            Each knot, a letter written by hands that learned from their grandfathers.
          </p>
        </motion.div>

        {/* Saffron rule */}
        <motion.div
          className="w-16 h-px bg-saffron my-8"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHero ? 1 : 0 }}
          transition={{ duration: 0.8, delay: isHero ? 0.7 : 0, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
        />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHero ? 1 : 0, y: isHero ? 0 : 20 }}
          transition={{ duration: 0.8, delay: isHero ? 0.9 : 0 }}
        >
          <OrnateButton variant="outline">Explore the Collection</OrnateButton>
        </motion.div>

        {/* Heritage line */}
        <motion.p
          className="font-cormorant text-xs tracking-[0.4em] text-ivory/25 uppercase mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHero ? 1 : 0 }}
          transition={{ duration: 0.6, delay: isHero ? 1.1 : 0 }}
        >
          Handwoven since the Mughal era
        </motion.p>
      </motion.div>

      {/* Skip hint */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.p
            className="fixed bottom-8 left-1/2 -translate-x-1/2 font-cormorant text-xs tracking-widest text-ivory/25 uppercase z-[51] pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 3, duration: 1 }}
          >
            Click anywhere to skip
          </motion.p>
        )}
      </AnimatePresence>

      {/* Spacer to ensure section takes full height for scroll */}
      <div className="min-h-screen" />
    </section>
  );
}
