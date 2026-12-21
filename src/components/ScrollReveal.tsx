import { ReactNode } from 'react';
import { motion } from 'framer-motion';

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}

/**
 * Smooth editorial text/block reveal on scroll with subtle blur-to-crisp finish.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 26,
  duration = 0.85,
  className = '',
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(3px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration, delay, ease: EASE_LUXURY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked curtain reveal for photographs as the guest scrolls into view.
 */
export function PhotoReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0.25,
        clipPath: 'inset(14% 0% 0% 0%)',
        scale: 1.07,
      }}
      whileInView={{
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, delay, ease: EASE_LUXURY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
