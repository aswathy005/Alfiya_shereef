import { motion } from 'framer-motion';
import { BotanicalCornerSprig, BotanicalCrest, BotanicalDivider } from './Botanicals';
import { WEDDING_DATA } from '../data/weddingData';

interface OpeningGateProps {
  onOpen: () => void;
}

export function OpeningGate({ onOpen }: OpeningGateProps) {
  return (
    <motion.div
      key="opening-gate"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        filter: 'blur(6px)',
        transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-white px-4 py-6 text-[#262A22] sm:px-6 sm:py-10"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Opening Screen"
    >
      {/* Framed Luxury Archival Cover Card (inspired by bespoke invitation cards) */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[440px] flex-col items-center overflow-hidden rounded-[24px] border border-[#B6955A]/45 bg-[#FFFDF8] px-6 py-12 text-center shadow-[0_28px_80px_rgba(42,51,36,0.1)] sm:max-w-[500px] sm:px-12 sm:py-16"
      >
        {/* Soft botanical sage & champagne watercolor mist behind lower card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 95%, rgba(138, 150, 121, 0.16) 0%, rgba(215, 194, 152, 0.12) 38%, rgba(255, 253, 248, 0) 72%)',
          }}
        />

        {/* Inner hairline frame */}
        <div className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#8A9679]/25 sm:inset-4" />

        {/* Animated botanical corner sprigs */}
        <BotanicalCornerSprig
          className="pointer-events-none absolute top-2 right-2 h-16 w-16 text-[#5E6D50] sm:top-3 sm:right-3 sm:h-24 sm:w-24"
          delay={0.05}
        />
        <BotanicalCornerSprig
          className="pointer-events-none absolute bottom-2 left-2 h-16 w-16 text-[#5E6D50] sm:bottom-3 sm:left-3 sm:h-24 sm:w-24"
          mirrored
          delay={0.15}
        />

        {/* Center ceremonial content */}
        <div className="relative z-10 flex w-full flex-col items-center">
          {/* Botanical crest with A & S monogram */}
          <div className="relative mb-4 flex h-24 w-24 items-center justify-center sm:mb-5 sm:h-28 sm:w-28">
            <BotanicalCrest className="h-full w-full" />
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-serif absolute text-lg tracking-[0.14em] text-[#3A4532] sm:text-xl"
            >
              A <span className="font-script text-xl text-[#B6955A] sm:text-2xl">&amp;</span> S
            </motion.span>
          </div>

          {/* Bismillah greeting */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-sm italic tracking-[0.06em] text-[#5E6D50] sm:text-base"
          >
            {WEDDING_DATA.couple.greeting}
          </motion.p>

          {/* Together with their families */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#5A5F53] sm:text-[11px]"
          >
            {WEDDING_DATA.couple.openingSubtitle}
          </motion.p>

          {/* Flowing Script Couple Names (inspired by reference cover typography) */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-col items-center text-[#2A3324] sm:mt-6"
          >
            <span className="font-script text-5xl leading-[1.05] sm:text-6xl">
              {WEDDING_DATA.couple.brideTitle}
            </span>
            <span className="my-1.5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#B6955A]/55" />
              <span className="font-script text-2xl text-[#B6955A] sm:text-3xl">&amp;</span>
              <span className="h-[1px] w-10 bg-[#B6955A]/55" />
            </span>
            <span className="font-script text-5xl leading-[1.05] sm:text-6xl">
              {WEDDING_DATA.couple.groomTitle}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="my-4 sm:my-5"
          >
            <BotanicalDivider />
          </motion.div>

          {/* Wedding date */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#5E6D50]"
          >
            {WEDDING_DATA.couple.dateDisplay}
          </motion.p>

          {/* Open Invitation button */}
          <motion.button
            type="button"
            onClick={onOpen}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative mt-6 inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#B6955A]/65 bg-[#3A4532] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.26em] text-[#FAF7F0] shadow-[0_12px_32px_rgba(42,51,36,0.18)] transition-all duration-300 hover:border-[#B6955A] hover:bg-[#2A3324] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50] sm:mt-7 sm:px-10"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#D7C298]/22 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative">Open Invitation</span>
            <span
              aria-hidden="true"
              className="relative h-1.5 w-1.5 rounded-full bg-[#D7C298] transition-transform duration-300 group-hover:scale-125"
            />
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 0.55, delay: 0.62 }}
            className="mt-4 px-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[#5E6D50]"
          >
            ♪ Best experienced with sound
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}
