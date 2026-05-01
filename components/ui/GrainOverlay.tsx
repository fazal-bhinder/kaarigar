'use client';

interface GrainOverlayProps {
  opacity?: number;
  className?: string;
}

/**
 * Shared grain texture overlay component.
 * Applies SVG feTurbulence noise with mix-blend-mode: overlay.
 * Use opacity 0.03–0.05 (lighter on dark sections, darker on light).
 */
export default function GrainOverlay({ opacity = 0.04, className = '' }: GrainOverlayProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none z-10 ${className}`}
      style={{
        opacity,
        mixBlendMode: 'overlay',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px',
      }}
    />
  );
}
