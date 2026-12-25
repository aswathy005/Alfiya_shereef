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
      className="relative h-[58vh] min-h-[380px] max-h-[620px] w-full overflow-hidden border-y border-[#C5A467]/35 bg-[#101B14]"
    >
      {/* Panoramic Parallax Landscape Photo */}
      <motion.div
        style={{ y: imgY }}
        className="absolute -inset-y-10 inset-x-0"
      >
        <img
          src={interlude.jpg}
          alt={interlude.alt}
          loading="lazy"
          className="h-full w-full object-cover object-[50%_38%]"
        />
      </motion.div>

      {/* Atmospheric emerald cinematic gradient veil for effortless text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,27,20,0.48) 0%, rgba(16,27,20,0.28) 42%, rgba(16,27,20,0.72) 100%)',
        }}
      />

      {/* Centered delicate antique-gold editorial border lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#E2CE9F]/28 sm:inset-7"
      />

      {/* Poetic Overlay Quote positioned low so couple faces stay completely unobstructed */}
      <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-10 text-center sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <ArabesqueDivider light className="mb-4 opacity-90" />
          <p className="font-serif text-2xl italic leading-snug text-[#FAF6EE] drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)] sm:text-4xl">
            &ldquo;{interlude.quote}&rdquo;
          </p>
          <p className="font-display mt-3 text-[10px] tracking-[0.34em] text-[#E2CE9F] uppercase sm:text-[11px]">
            {interlude.subline}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
