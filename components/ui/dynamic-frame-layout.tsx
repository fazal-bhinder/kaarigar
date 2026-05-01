'use client';

import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

/* ── Types ──────────────────────────────────────────────────── */
interface FrameData {
  id: string;
  src: string;
  alt: string;
  title?: string;
  defaultPos: { x: number; y: number };
}

interface DynamicFrameLayoutProps {
  frames: FrameData[];
  columns?: number;
  rows?: number;
  hoverSize?: number;
  gapSize?: number;
  cornerOrnament?: string;
  edgeH?: string;
  edgeV?: string;
  className?: string;
  onFrameHover?: (id: string | null) => void;
}

/* ── Single Frame ───────────────────────────────────────────── */
function FrameComponent({
  frame,
  isHovered,
  onHover,
  onLeave,
  style,
}: {
  frame: FrameData;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  style: React.CSSProperties;
}) {
  return (
    <motion.div
      className="relative overflow-hidden"
      style={style}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      layout
      transition={{ type: 'spring', stiffness: 200, damping: 30 }}
    >
      <motion.img
        src={frame.src}
        alt={frame.alt}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{
          scale: isHovered ? 1.08 : 1,
          filter: isHovered ? 'brightness(1.05)' : 'brightness(0.85)',
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Hover title overlay */}
      <motion.div
        className="absolute inset-0 flex items-end p-6 z-10"
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-obsidian/60 backdrop-blur-sm px-4 py-2">
          <span className="font-cormorant text-ivory text-lg tracking-widest">
            {frame.title || frame.alt}
          </span>
        </div>
      </motion.div>
      {/* Corner accents */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-saffron/40 pointer-events-none" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-saffron/40 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-saffron/40 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-saffron/40 pointer-events-none" />
    </motion.div>
  );
}

/* ── Grid Layout ────────────────────────────────────────────── */
export function DynamicFrameLayout({
  frames,
  columns = 3,
  rows = 3,
  hoverSize = 7,
  gapSize = 3,
  className = '',
  onFrameHover,
}: DynamicFrameLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleHover = useCallback(
    (id: string | null) => {
      setHoveredId(id);
      onFrameHover?.(id);
    },
    [onFrameHover]
  );

  // Calculate which cell is hovered
  const hoveredFrame = frames.find((f) => f.id === hoveredId);
  const hoveredCol = hoveredFrame ? hoveredFrame.defaultPos.x / (12 / columns) : -1;
  const hoveredRow = hoveredFrame ? hoveredFrame.defaultPos.y / (12 / rows) : -1;

  // Compute grid template based on hover state
  const getTemplate = (count: number, hoveredIdx: number) => {
    if (hoveredIdx < 0 || hoveredIdx >= count) {
      return Array(count).fill('1fr').join(' ');
    }
    const shrunkSize = (12 - hoverSize) / (count - 1);
    return Array(count)
      .fill(0)
      .map((_, i) => (i === hoveredIdx ? `${hoverSize}fr` : `${shrunkSize}fr`))
      .join(' ');
  };

  return (
    <div
      ref={containerRef}
      className={`w-full h-full ${className}`}
      style={{
        display: 'grid',
        gridTemplateColumns: getTemplate(columns, hoveredCol),
        gridTemplateRows: getTemplate(rows, hoveredRow),
        gap: `${gapSize}px`,
        transition: 'grid-template-columns 0.5s cubic-bezier(0.22,1,0.36,1), grid-template-rows 0.5s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      {frames.map((frame) => {
        const col = Math.round(frame.defaultPos.x / (12 / columns));
        const row = Math.round(frame.defaultPos.y / (12 / rows));
        return (
          <FrameComponent
            key={frame.id}
            frame={frame}
            isHovered={hoveredId === frame.id}
            onHover={() => handleHover(frame.id)}
            onLeave={() => handleHover(null)}
            style={{
              gridColumn: col + 1,
              gridRow: row + 1,
            }}
          />
        );
      })}
    </div>
  );
}
