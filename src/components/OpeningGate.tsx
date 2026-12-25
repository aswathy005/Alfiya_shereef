import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { CornerArabesque, RubElHizbCrest } from './IslamicMotifs';

interface OpeningGateProps {
  onOpen: () => void;
}

const DOOR_EASE = [0.76, 0, 0.24, 1] as const;

export function OpeningGate({ onOpen }: OpeningGateProps) {
  return (
    <motion.div
      key="opening-gate"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1, transition: { duration: 1.25 } }}
      className="fixed inset-0 z-50 flex min-h-[100dvh] items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Muslim Wedding and Reception Invitation Opening Screen"
    >
      {/* Left Palace Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: 0 }}
        exit={{
          x: '-102%',
          transition: { duration: 1.15, delay: 0.14, ease: DOOR_EASE },
        }}
        className="pointer-events-none fixed inset-y-0 left-0 w-1/2 overflow-hidden bg-[#0E1712] shadow-[12px_0_40px_rgba(0,0,0,0.45)]"
      >
        <div className="islamic-lattice-dark absolute inset-0 opacity-85" />
        {/* Warm emerald vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 100% 42%, rgba(29,48,36,0.75) 0%, rgba(14,23,18,0.92) 72%)',
          }}
        />
        {/* Recessed gold inner molding */}
        <div className="absolute inset-y-4 right-0 left-4 border-y border-l border-[#C5A467]/35 sm:inset-y-7 sm:left-7" />
        <div className="absolute inset-y-6 right-0 left-6 border-y border-l border-[#C5A467]/18 sm:inset-y-10 sm:left-10" />
        {/* Door seam gold trim */}
        <div className="absolute inset-y-0 right-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#C5A467]/65 to-transparent" />
        <CornerArabesque className="absolute top-5 left-5 h-11 w-11 sm:top-8 sm:left-8 sm:h-16 sm:w-16" />
        <CornerArabesque className="absolute bottom-5 left-5 h-11 w-11 -scale-y-100 sm:bottom-8 sm:left-8 sm:h-16 sm:w-16" />
      </motion.div>

      {/* Right Palace Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: 0 }}
        exit={{
          x: '102%',
          transition: { duration: 1.15, delay: 0.14, ease: DOOR_EASE },
        }}
        className="pointer-events-none fixed inset-y-0 right-0 w-1/2 overflow-hidden bg-[#0E1712] shadow-[-12px_0_40px_rgba(0,0,0,0.45)]"
      >
        <div className="islamic-lattice-dark absolute inset-0 opacity-85" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 0% 42%, rgba(29,48,36,0.75) 0%, rgba(14,23,18,0.92) 72%)',
          }}
        />
        <div className="absolute inset-y-4 right-4 left-0 border-y border-r border-[#C5A467]/35 sm:inset-y-7 sm:right-7" />
        <div className="absolute inset-y-6 right-6 left-0 border-y border-r border-[#C5A467]/18 sm:inset-y-10 sm:right-10" />
        <div className="absolute inset-y-0 left-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#C5A467]/65 to-transparent" />
        <CornerArabesque className="absolute top-5 right-5 h-11 w-11 -scale-x-100 sm:top-8 sm:right-8 sm:h-16 sm:w-16" />
        <CornerArabesque className="absolute right-5 bottom-5 h-11 w-11 scale-[-1] sm:right-8 sm:bottom-8 sm:h-16 sm:w-16" />
      </motion.div>

      {/* Soft ambient gold bloom radiating from center seam */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.55 }}
        exit={{ opacity: 0, scale: 1.4, transition: { duration: 0.55 } }}
        className="pointer-events-none fixed top-1/2 left-1/2 z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(197,164,103,0.16) 0%, rgba(29,48,36,0.12) 45%, transparent 72%)',
        }}
      />

      {/* Center Seal & Ceremonial Typography */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          scale: 0.9,
          filter: 'blur(4px)',
          transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex w-full max-w-[440px] flex-col items-center px-6 py-8 text-center text-[#FAF6EE]"
      >
        {/* Arabic Bismillah */}
        <motion.p
          dir="rtl"
          lang="ar"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="font-arabic text-2xl leading-relaxed text-[#E2CE9F] sm:text-3xl"
        >
          {WEDDING_DATA.couple.bismillahArabic}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="font-serif mt-1 text-xs italic tracking-[0.08em] text-[#C5A467] sm:text-sm"
        >
          {WEDDING_DATA.couple.greeting}
        </motion.p>

        {/* Rub el Hizb interactive-looking royal monogram seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative my-5 flex h-32 w-32 items-center justify-center sm:my-7 sm:h-36 sm:w-36"
        >
          <RubElHizbCrest className="h-full w-full drop-shadow-[0_0_24px_rgba(197,164,103,0.18)]" />
          <div className="absolute flex flex-col items-center">
            <span className="font-display text-xl tracking-[0.18em] text-[#FAF6EE] sm:text-2xl">
              A <span className="font-script text-2xl tracking-normal text-[#E2CE9F] sm:text-3xl">&amp;</span> S
            </span>
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32 }}
          className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#E2CE9F]/80 sm:text-[11px]"
        >
          {WEDDING_DATA.couple.openingSubtitle}
        </motion.p>

        {/* Couple Names */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 flex flex-col items-center"
        >
          <span className="font-script gold-foil-text text-[3.35rem] leading-[1.02] sm:text-6xl">
            {WEDDING_DATA.couple.brideTitle}
          </span>
          <span className="my-1 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C5A467]/75" />
            <span className="font-serif text-sm italic tracking-[0.18em] text-[#E2CE9F]/85 uppercase">
              with
            </span>
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C5A467]/75" />
          </span>
          <span className="font-script gold-foil-text text-[3.35rem] leading-[1.02] sm:text-6xl">
            {WEDDING_DATA.couple.groomTitle}
          </span>
        </motion.h1>

        {/* Event Label & Date Range */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          className="mt-5 flex flex-col items-center gap-1.5"
        >
          <p className="font-display text-[11px] tracking-[0.34em] text-[#E2CE9F] uppercase sm:text-xs">
            Nikah &amp; Reception
          </p>
          <p className="text-[11px] font-light tracking-[0.22em] text-[#FAF6EE]/80 uppercase sm:text-xs">
            {WEDDING_DATA.couple.dateRangeDisplay}
          </p>
          <p className="font-serif text-xs italic text-[#C5A467]/90 sm:text-sm">
            {WEDDING_DATA.couple.hijriDisplay} · Kerala
          </p>
        </motion.div>

        {/* Primary Open Invitation Seal CTA */}
        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group relative mt-7 inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#C5A467]/80 bg-gradient-to-r from-[#B89552] via-[#D8BE86] to-[#B89552] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#0E1712] shadow-[0_14px_38px_rgba(0,0,0,0.45),0_0_24px_rgba(197,164,103,0.22)] transition-all duration-300 hover:shadow-[0_16px_42px_rgba(0,0,0,0.55),0_0_32px_rgba(226,206,159,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2CE9F] sm:px-10 sm:text-xs"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          <span className="relative">Open Invitation</span>
          <span
            aria-hidden="true"
            className="relative h-1.5 w-1.5 rotate-45 bg-[#0E1712]/80 transition-transform duration-300 group-hover:rotate-90"
          />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.72 }}
          transition={{ duration: 0.6, delay: 0.68 }}
          className="mt-4 text-[10px] font-medium uppercase tracking-[0.24em] text-[#E2CE9F]"
        >
          ♪ Best experienced with sound
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
