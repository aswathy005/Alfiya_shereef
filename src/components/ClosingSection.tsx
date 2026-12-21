import { motion } from 'framer-motion';
import { ArrowUp, RotateCcw } from 'lucide-react';
import { BotanicalCornerSprig, BotanicalDivider } from './Botanicals';
import { OptimizedImage } from './OptimizedImage';
import { PhotoReveal, ScrollReveal } from './ScrollReveal';
import { WEDDING_DATA } from '../data/weddingData';

export function ClosingSection({ onReplay }: { onReplay?: () => void }) {
  const closing = WEDDING_DATA.closing;
  const photo = WEDDING_DATA.photos.closing;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="closing"
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Subtle animated corner botanicals */}
      <BotanicalCornerSprig
        className="pointer-events-none absolute top-4 right-4 h-24 w-24 text-[#5E6D50]/65 sm:top-8 sm:right-8 sm:h-32 sm:w-32"
        delay={0.15}
      />
      <BotanicalCornerSprig
        className="pointer-events-none absolute bottom-4 left-4 h-24 w-24 text-[#5E6D50]/65 sm:bottom-8 sm:left-8 sm:h-32 sm:w-32"
        mirrored
        delay={0.3}
      />

      <div className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-14">
        {/* Serene Couple Photograph in matching arch frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[330px] md:col-span-5 md:max-w-[370px]"
        >
          <div className="relative rounded-t-[999px] rounded-b-[20px] border border-[#B6955A]/35 bg-[#FFFDF8] p-3 shadow-[0_22px_55px_rgba(42,51,36,0.1)]">
            <div className="pointer-events-none absolute -top-2.5 -right-2.5 bottom-2.5 left-2.5 rounded-t-[999px] rounded-b-[20px] border border-[#B6955A]/45" />
            <PhotoReveal>
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-t-[999px] rounded-b-[14px]">
                <OptimizedImage
                  webp={photo.webp}
                  jpg={photo.jpg}
                  alt={photo.alt}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center"
                />
              </div>
            </PhotoReveal>
          </div>
        </motion.div>

        {/* Emotional Blessing & Sign-Off */}
        <div className="flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left">
          <ScrollReveal delay={0.1} y={24}>
            <h2 className="font-serif text-3xl font-light leading-snug tracking-[0.02em] text-[#2A3324] sm:text-5xl">
              &ldquo;{closing.headline}&rdquo;
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.18} y={14} className="my-6 md:justify-start">
            <BotanicalDivider className="md:justify-start" />
          </ScrollReveal>

          <ScrollReveal delay={0.24} y={20}>
            <p className="font-serif max-w-lg text-lg italic leading-relaxed text-[#474D41] sm:text-xl">
              &ldquo;{closing.message}&rdquo;
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.32} y={18} className="mt-8 space-y-1.5">
            <p className="font-script text-3xl text-[#B6955A] sm:text-4xl">
              {closing.signOff}
            </p>
            <p className="font-serif text-xl font-medium tracking-[0.14em] text-[#2A3324] sm:text-2xl">
              {closing.names}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.38} y={16} className="mt-10 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B6955A]/50 bg-[#FFFDF8] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#3A4532] transition-colors hover:border-[#B6955A] hover:bg-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50]"
            >
              <ArrowUp className="h-3.5 w-3.5 stroke-[1.7]" />
              <span>Back to Top</span>
            </button>

            {onReplay && (
              <button
                type="button"
                onClick={onReplay}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#8A9679]/40 bg-white px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#5E6D50] transition-colors hover:border-[#5E6D50] hover:text-[#2A3324] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50]"
              >
                <RotateCcw className="h-3.5 w-3.5 stroke-[1.7]" />
                <span>Replay Invitation</span>
              </button>
            )}
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
}
