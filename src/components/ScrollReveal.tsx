import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  amount?: 'some' | 'all' | number;
  margin?: string;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 1.45,
  amount = 'some',
  margin = '0px 0px -96px 0px',
}: ScrollRevealProps) {
  const effectiveDelay = (margin === '0px' ? 0.12 : 0.2) + delay;

  return (
    <motion.div
      data-scroll-reveal=""
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin }}
      transition={{
        duration,
        delay: effectiveDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
