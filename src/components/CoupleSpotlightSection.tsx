import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { ArabesqueDivider, ArchFinial, RubElHizbCrest } from './IslamicMotifs';
import { OptimizedImage } from './OptimizedImage';
import { PhotoReveal, ScrollReveal } from './ScrollReveal';

export function CoupleSpotlightSection() {
  const { bride, groom } = WEDDING_DATA.spotlight;

  return (
    <section
      id="couple"
      className="silk-paper relative overflow-hidden border-t border-[#C5A467]/25 px-5 py-20 sm:px-8 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="islamic-lattice-light pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-xl text-center sm:mb-16">
          <ScrollReveal delay={0.04} y={14}>
            <p className="font-display text-[10px] tracking-[0.38em] text-[#9E7C41] uppercase sm:text-[11px]">
              Two Souls · One Destiny
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.12} y={18}>
            <h2 className="font-serif mt-3 text-4xl font-light tracking-[0.03em] text-[#132018] sm:text-5xl">
              The Bride &amp; The Groom
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.18} y={10} className="mt-5">
            <ArabesqueDivider />
          </ScrollReveal>
        </div>

        {/* Twin Mughal-Arched Portraits with Central Seal */}
        <div className="relative grid grid-cols-1 items-start gap-12 md:grid-cols-11 md:gap-4 lg:gap-8">
          {/* Bride Card */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex w-full max-w-[350px] flex-col items-center text-center md:col-span-5"
          >
            <div className="mb-1 flex justify-center">
              <ArchFinial className="h-7 w-24" strokeColor="#B59252" />
            </div>
            <div className="relative w-full">
              <div
                aria-hidden="true"
                className="arch-clip pointer-events-none absolute -top-2.5 -left-2.5 right-2.5 bottom-2.5 border border-[#C5A467]/45"
              />
              <div className="arch-clip relative aspect-[2/3] w-full overflow-hidden border border-[#C5A467]/50 bg-[#FFFDF9] p-2.5 shadow-[0_24px_60px_rgba(19,32,24,0.1)]">
                <PhotoReveal delay={0.1} className="h-full w-full">
                  <div className="arch-clip h-full w-full overflow-hidden">
                    <OptimizedImage
                      jpg={bride.jpg}
                      alt={bride.alt}
                      className="h-full w-full"
                      imgClassName={`h-full w-full object-cover ${bride.objectPos}`}
                    />
                  </div>
                </PhotoReveal>
              </div>
            </div>

            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#9E7C41]">
              {bride.role}
            </p>
            <h3 className="font-script mt-1 text-5xl text-[#132018]">
              {bride.name}
            </h3>
            <p className="font-serif mt-2 text-base text-[#435046] sm:text-lg">
              {bride.parents}
            </p>
            <p className="font-serif text-sm italic text-[#5A6B52]">
              {bride.place}
            </p>
          </motion.article>

          {/* Center Emblem connecting both arches */}
          <div className="hidden items-center justify-center md:col-span-1 md:flex md:self-center md:pb-24">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <RubElHizbCrest className="h-full w-full" strokeColor="#B59252" />
              <span className="font-script absolute text-3xl text-[#E2CE9F]">
                &amp;
              </span>
            </div>
          </div>

          {/* Mobile subtle divider */}
          <div className="flex justify-center md:hidden">
            <span className="flex items-center gap-3">
              <span className="h-[1px] w-14 bg-[#C5A467]/50" />
              <span className="font-script text-4xl text-[#B59252]">&amp;</span>
              <span className="h-[1px] w-14 bg-[#C5A467]/50" />
            </span>
          </div>

          {/* Groom Card */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex w-full max-w-[350px] flex-col items-center text-center md:col-span-5"
          >
            <div className="mb-1 flex justify-center">
              <ArchFinial className="h-7 w-24" strokeColor="#B59252" />
            </div>
            <div className="relative w-full">
              <div
                aria-hidden="true"
                className="arch-clip pointer-events-none absolute -top-2.5 -right-2.5 bottom-2.5 left-2.5 border border-[#C5A467]/45"
              />
              <div className="arch-clip relative aspect-[2/3] w-full overflow-hidden border border-[#C5A467]/50 bg-[#FFFDF9] p-2.5 shadow-[0_24px_60px_rgba(19,32,24,0.1)]">
                <PhotoReveal delay={0.22} className="h-full w-full">
                  <div className="arch-clip h-full w-full overflow-hidden">
                    <OptimizedImage
                      jpg={groom.jpg}
                      alt={groom.alt}
                      className="h-full w-full"
                      imgClassName={`h-full w-full object-cover ${groom.objectPos}`}
                    />
                  </div>
                </PhotoReveal>
              </div>
            </div>

            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#9E7C41]">
              {groom.role}
            </p>
            <h3 className="font-script mt-1 text-5xl text-[#132018]">
              {groom.name}
            </h3>
            <p className="font-serif mt-2 text-base text-[#435046] sm:text-lg">
              {groom.parents}
            </p>
            <p className="font-serif text-sm italic text-[#5A6B52]">
              {groom.place}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
