'use client';

import { motion } from 'framer-motion';
import { type ReactNode, useState } from 'react';

interface OrnateButtonProps {
  children: ReactNode;
  variant?: 'outline' | 'filled';
  href?: string;
  onClick?: () => void;
  className?: string;
}

function CornerDiamond({ pos, color, show }: { pos: string; color: string; show: boolean }) {
  return (
    <motion.svg
      width="6"
      height="6"
      viewBox="0 0 6 6"
      className={`absolute ${pos}`}
      animate={{ scale: show ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <path d="M3 0L6 3L3 6L0 3Z" fill={color} />
    </motion.svg>
  );
}

export default function OrnateButton({
  children,
  variant = 'outline',
  href,
  onClick,
  className = '',
}: OrnateButtonProps) {
  const [hovered, setHovered] = useState(false);

  const base =
    'relative inline-flex items-center justify-center px-10 py-4 font-cormorant text-lg tracking-[0.2em] uppercase transition-all duration-500';
  const style =
    variant === 'outline'
      ? 'border border-current text-ivory hover:bg-saffron hover:border-saffron hover:text-obsidian'
      : 'bg-saffron text-obsidian hover:bg-gold';

  const Tag = href ? 'a' : 'button';
  const dc = variant === 'outline' ? '#D4890A' : '#8B1A1A';

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="inline-block"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <Tag
        href={href}
        onClick={onClick}
        className={`${base} ${style} ${className} cursor-pointer`}
      >
        <CornerDiamond pos="top-[-3px] left-[-3px]" color={dc} show={hovered} />
        <CornerDiamond pos="top-[-3px] right-[-3px]" color={dc} show={hovered} />
        <CornerDiamond pos="bottom-[-3px] left-[-3px]" color={dc} show={hovered} />
        <CornerDiamond pos="bottom-[-3px] right-[-3px]" color={dc} show={hovered} />
        {children}
      </Tag>
    </motion.div>
  );
}
