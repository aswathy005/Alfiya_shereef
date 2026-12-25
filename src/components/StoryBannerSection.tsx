import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { ArabesqueDivider } from './IslamicMotifs';

export function StoryBannerSection() {
  const interlude = WEDDING_DATA.interlude;
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      ref={containerRef}
      aria-label="Couple Forest Interlude"
      className="relative w-full overflow-hidden border-y border-[#C5A467]/35 bg-[#101B14]"
    >
      {/* Responsive Image Stage: full natural 3:2 on mobile, panoramic parallax on tablet/desktop */}
      <div className="relative aspect-[3/2] w-full overflow-hidden sm:aspect-[16/9] sm:min-h-[420px] sm:max-h-[680px] lg:max-h-[740px]">
        {/* Mobile: static natural 3:2 photo so zero parallax gaps or side crops */}
        <img
          src={interlude.jpg}
          alt={interlude.alt}
          loading="lazy"
          className="absolute inset-0 block h-full w-full object-cover object-center sm:hidden"
        />

        {/* Tablet & Desktop: smooth parallax with percentage bleed so edges never show */}
        <motion.div
          style={{ y: imgY }}
          className="absolute -inset-y-[7%] inset-x-0 hidden sm:block"
        >
          <img
            src={interlude.jpg}
            alt={interlude.alt}
            loading="lazy"
            className="block h-full w-full object-cover object-[55%_45%] lg:object-[50%_48%]"
          />
        </motion.div>

        {/* Subtle bottom fade on mobile; stronger cinematic veil on tablet/desktop for overlaid quote */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,27,20,0.08) 0%, rgba(16,27,20,0) 60%, rgba(16,27,20,0.45) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden sm:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,27,20,0.28) 0%, rgba(16,27,20,0.12) 45%, rgba(16,27,20,0.78) 100%)',
          }}
        />

        {/* Centered delicate antique-gold editorial border lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#E2CE9F]/28 sm:inset-7"
        />

        {/* Desktop & Tablet Overlay Quote positioned low so couple faces stay unobstructed */}
        <div className="relative z-10 hidden h-full flex-col items-center justify-end px-6 pb-10 text-center sm:flex sm:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <ArabesqueDivider light className="mb-4 opacity-90" />
            <p className="font-serif text-3xl italic leading-snug text-[#FAF6EE] drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)] lg:text-4xl">
              &ldquo;{interlude.quote}&rdquo;
            </p>
            <p className="font-display mt-3 text-[11px] tracking-[0.34em] text-[#E2CE9F] uppercase">
              {interlude.subline}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Mobile Quote Band below the uncropped photo so faces & roses stay 100% clear */}
      <div className="relative z-10 bg-[#101B14] px-6 py-8 text-center sm:hidden">
        <ArabesqueDivider light className="mb-3 opacity-90" />
        <p className="font-serif text-xl italic leading-snug text-[#FAF6EE]">
          &ldquo;{interlude.quote}&rdquo;
        </p>
        <p className="font-display mt-2.5 text-[10px] tracking-[0.3em] text-[#E2CE9F] uppercase">
          {interlude.subline}
        </p>
      </div>
    </section>
  );
}
