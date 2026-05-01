'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import React from 'react';

interface LenisInstance {
  raf: (time: number) => void;
  destroy: () => void;
  on: (event: string, callback: (...args: unknown[]) => void) => void;
}

const LenisContext = createContext<LenisInstance | null>(null);

export function useLenisInstance(): LenisInstance | null {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisInstance | null>(null);
  const [lenis, setLenis] = useState<LenisInstance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let animationId: number;

    const init = async () => {
      const Lenis = (await import('lenis')).default;
      const gsapModule = await import('gsap');
      const gsap = gsapModule.default || gsapModule;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');

      gsap.registerPlugin(ScrollTrigger);

      const instance = new Lenis({
        lerp: 0.08,
        duration: 1.4,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
      }) as unknown as LenisInstance;

      lenisRef.current = instance;
      setLenis(instance);

      // Sync Lenis → GSAP ScrollTrigger
      instance.on('scroll', () => {
        ScrollTrigger.update();
      });

      // Disable GSAP lag smoothing for Lenis compat
      gsap.ticker.lagSmoothing(0);

      // RAF loop
      const raf = (time: number) => {
        instance.raf(time);
        animationId = requestAnimationFrame(raf);
      };
      animationId = requestAnimationFrame(raf);

      // Refresh after init
      setTimeout(() => ScrollTrigger.refresh(), 150);
    };

    init();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (lenisRef.current) lenisRef.current.destroy();
    };
  }, []);

  return React.createElement(LenisContext.Provider, { value: lenis }, children);
}
