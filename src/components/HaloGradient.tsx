import React from 'react';
import { motion } from 'motion/react';

interface HaloGradientProps {
  color: 'navy' | 'red';
  className?: string;
}

export default function HaloGradient({ color, className = "" }: HaloGradientProps) {
  const navyGradient = 'radial-gradient(circle at center, rgba(0, 32, 159, 0.45) 0%, transparent 75%)';
  const redGradient = 'radial-gradient(circle at center, rgba(227, 24, 55, 0.45) 0%, transparent 75%)';

  return (
    <motion.div
      className={`absolute z-0 blur-[150px] pointer-events-none transition-opacity duration-1000 opacity-50 transform-gpu will-change-transform ${className}`}
      style={{
        background: color === 'navy' ? navyGradient : redGradient,
      }}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.6, 0.9, 0.6],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );
}
