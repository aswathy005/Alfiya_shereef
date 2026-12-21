import { motion } from 'framer-motion';

interface SprigProps {
  className?: string;
  mirrored?: boolean;
  delay?: number;
}

/**
 * Minimal botanical olive-leaf corner sprig inspired directly by the supplied wedding invitation card.
 */
export function BotanicalCornerSprig({
  className = '',
  mirrored = false,
  delay = 0.2,
}: SprigProps) {
  return (
    <motion.svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={mirrored ? { transform: 'scale(-1, -1)' } : undefined}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay }}
      aria-hidden="true"
    >
      <motion.g
        animate={{ rotate: [0, 1.4, 0, -1, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '108px 32px' }}
      >
        {/* Main curved stem */}
        <motion.path
          d="M118 14 C104 42, 84 62, 42 74"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Secondary branch upward */}
        <motion.path
          d="M92 48 C100 34, 108 22, 110 8"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: delay + 0.15 }}
        />
        {/* Delicate leaves */}
        <motion.path
          d="M101 35 C90 29, 84 18, 92 10 C100 18, 104 27, 101 35 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.06"
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.3 }}
        />
        <motion.path
          d="M108 42 C118 37, 127 42, 128 52 C119 54, 111 49, 108 42 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.06"
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.4 }}
        />
        <motion.path
          d="M84 54 C74 44, 65 40, 58 47 C64 56, 75 58, 84 54 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.05"
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.5 }}
        />
        <motion.path
          d="M88 60 C97 64, 103 74, 96 83 C87 79, 84 68, 88 60 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.05"
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.6 }}
        />
        {/* Tiny botanical buds */}
        <circle cx="110" cy="8" r="2" fill="currentColor" opacity="0.7" />
        <circle cx="123" cy="20" r="1.6" fill="currentColor" opacity="0.55" />
        <circle cx="72" cy="34" r="1.5" fill="currentColor" opacity="0.55" />
      </motion.g>
    </motion.svg>
  );
}

/**
 * Horizontal olive-branch flourish divider for section headers and card breaks.
 */
export function BotanicalDivider({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const strokeClass = light ? 'text-[#D7C298]' : 'text-[#8A9679]';
  const accentClass = light ? 'text-[#FAF7F0]/70' : 'text-[#B6955A]';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-[1px] w-12 sm:w-20 ${
          light
            ? 'bg-gradient-to-r from-transparent to-[#D7C298]/60'
            : 'bg-gradient-to-r from-transparent to-[#B6955A]/55'
        }`}
      />
      <svg
        viewBox="0 0 80 28"
        fill="none"
        className={`h-6 w-16 ${strokeClass}`}
      >
        <path
          d="M6 14 C24 14, 30 14, 40 14 C50 14, 56 14, 74 14"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        {/* Left olive leaf pair */}
        <path
          d="M28 14 C24 8, 17 7, 14 10 C18 14, 24 15, 28 14 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M28 14 C24 20, 17 21, 14 18 C18 14, 24 13, 28 14 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.1"
        />
        {/* Right olive leaf pair */}
        <path
          d="M52 14 C56 8, 63 7, 66 10 C62 14, 56 15, 52 14 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M52 14 C56 20, 63 21, 66 18 C62 14, 56 13, 52 14 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.1"
        />
        {/* Center diamond bud */}
        <path
          d="M40 8 L45 14 L40 20 L35 14 Z"
          className={accentClass}
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.18"
        />
      </svg>
      <span
        className={`h-[1px] w-12 sm:w-20 ${
          light
            ? 'bg-gradient-to-l from-transparent to-[#D7C298]/60'
            : 'bg-gradient-to-l from-transparent to-[#B6955A]/55'
        }`}
      />
    </div>
  );
}

/**
 * Circular botanical wreath crest for the Opening Screen & Closing flourish.
 */
export function BotanicalCrest({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      {/* Outer hairline champagne ring */}
      <motion.circle
        cx="90"
        cy="90"
        r="74"
        stroke="#B6955A"
        strokeOpacity="0.4"
        strokeWidth="0.9"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Inner dashed/subtle olive ring */}
      <circle
        cx="90"
        cy="90"
        r="67"
        stroke="#8A9679"
        strokeOpacity="0.32"
        strokeWidth="0.75"
        strokeDasharray="3 5"
      />
      {/* Top olive leaves */}
      <motion.g
        animate={{ rotate: [0, 1.5, 0, -1.5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '90px 90px' }}
      >
        <path
          d="M90 16 C83 11, 77 12, 74 17 C80 20, 86 19, 90 16 Z"
          stroke="#5E6D50"
          strokeWidth="1"
          fill="#8A9679"
          fillOpacity="0.14"
        />
        <path
          d="M90 16 C97 11, 103 12, 106 17 C100 20, 94 19, 90 16 Z"
          stroke="#5E6D50"
          strokeWidth="1"
          fill="#8A9679"
          fillOpacity="0.14"
        />
        {/* Bottom olive leaves */}
        <path
          d="M90 164 C83 169, 77 168, 74 163 C80 160, 86 161, 90 164 Z"
          stroke="#5E6D50"
          strokeWidth="1"
          fill="#8A9679"
          fillOpacity="0.14"
        />
        <path
          d="M90 164 C97 169, 103 168, 106 163 C100 160, 94 161, 90 164 Z"
          stroke="#5E6D50"
          strokeWidth="1"
          fill="#8A9679"
          fillOpacity="0.14"
        />
        {/* Side buds */}
        <circle cx="16" cy="90" r="2.2" fill="#B6955A" fillOpacity="0.65" />
        <circle cx="164" cy="90" r="2.2" fill="#B6955A" fillOpacity="0.65" />
      </motion.g>
    </motion.svg>
  );
}
