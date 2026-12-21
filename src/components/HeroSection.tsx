import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { OptimizedImage } from './OptimizedImage';
import { BotanicalCornerSprig } from './Botanicals';

interface HeroSectionProps {
  isReady: boolean;
}

export function HeroSection({ isReady }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const animStart = isReady ? 0.15 : 999;

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-white px-5 pt-16 pb-14 sm:px-10 md:py-20"
    >
      {/* Subtle delicate botanical corner sprigs on the white canvas */}
      <BotanicalCornerSprig
        className="pointer-events-none absolute top-14 right-2 h-24 w-24 text-[#8A9679]/55 sm:top-16 sm:right-8 sm:h-32 sm:w-32"
        delay={0.3}
      />
      <BotanicalCornerSprig
        className="pointer-events-none absolute bottom-4 left-2 h-20 w-20 text-[#8A9679]/50 sm:bottom-8 sm:left-8 sm:h-28 sm:w-28"
        mirrored
        delay={0.45}
      />

      {/* Main Content Grid: Mobile stacks crisp framed photo + names cleanly on white; Desktop uses editorial split */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-12">
        {/* Framed Uncropped Couple Photograph (shows first on mobile, right column on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={isReady ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{
            duration: 1.1,
            delay: animStart + 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ y: photoY }}
          className="order-1 flex justify-center md:order-2 md:col-span-6 md:justify-end"
        >
          <div className="relative w-full max-w-[260px] sm:max-w-[340px] md:max-w-[430px] lg:max-w-[460px]">
            {/* Soft champagne radial aura behind arch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full opacity-70 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(215,194,152,0.28) 0%, rgba(138,150,121,0.12) 50%, rgba(255,255,255,0) 75%)',
              }}
            />
            {/* Champagne hairline architectural offset arch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -right-2.5 bottom-2.5 left-2.5 rounded-t-[999px] rounded-b-[20px] border border-[#B6955A]/55 sm:-top-3.5 sm:-right-3.5 sm:bottom-3.5 sm:left-3.5"
            />
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-t-[999px] rounded-b-[20px] border border-[#B6955A]/30 bg-[#FAF7F0] p-2 shadow-[0_24px_65px_rgba(42,51,36,0.13)] sm:p-3">
              <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[14px]">
                <OptimizedImage
                  webp={WEDDING_DATA.photos.hero.webp}
                  jpg={WEDDING_DATA.photos.hero.jpg}
                  alt={WEDDING_DATA.photos.hero.alt}
                  priority
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Editorial Typography Column */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="order-2 flex flex-col items-center text-center text-[#2A3324] md:order-1 md:col-span-6 md:items-start md:text-left"
        >
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: animStart, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 text-[10px] font-medium uppercase tracking-[0.34em] text-[#5E6D50] sm:mb-4 sm:text-xs"
          >
            Wedding Invitation
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1.05,
              delay: animStart + 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif flex flex-col items-center leading-[0.95] font-light tracking-[0.08em] text-[#2A3324] md:items-start"
          >
            <span className="text-[2.65rem] sm:text-6xl lg:text-7xl">
              {WEDDING_DATA.couple.bride}
            </span>
            <span className="font-script my-1 text-3xl text-[#B6955A] sm:my-2 sm:text-5xl lg:text-6xl">
              &amp;
            </span>
            <span className="text-[2.65rem] sm:text-6xl lg:text-7xl">
              {WEDDING_DATA.couple.groom}
            </span>
          </motion.h1>

          {/* Hairline rule */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isReady ? { scaleX: 1, opacity: 1 } : {}}
            transition={{
              duration: 0.9,
              delay: animStart + 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="my-4 h-[1px] w-24 origin-center bg-[#B6955A]/60 sm:my-5 md:origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.9,
              delay: animStart + 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif text-lg italic tracking-[0.04em] text-[#474D41] sm:text-2xl"
          >
            &ldquo;{WEDDING_DATA.couple.tagline}&rdquo;
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.85,
              delay: animStart + 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 inline-flex items-center gap-3 rounded-full border border-[#B6955A]/45 bg-[#FAF7F0] px-5 py-2 sm:mt-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#B6955A]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#3A4532] sm:text-xs">
              {WEDDING_DATA.couple.dateDisplay}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.a
        href="#invitation"
        initial={{ opacity: 0 }}
        animate={isReady ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: animStart + 0.85 }}
        aria-label="Scroll down to invitation card"
        className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[#5E6D50] transition-colors hover:text-[#2A3324] sm:bottom-6"
      >
        <span className="text-[10px] uppercase tracking-[0.32em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 stroke-[1.5]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
