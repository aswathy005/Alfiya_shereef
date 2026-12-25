import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { OptimizedImage } from './OptimizedImage';
import { ArchFinial, GeometricRosette } from './IslamicMotifs';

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
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const animStart = isReady ? 0.35 : 999;

  return (
    <section
      ref={heroRef}
      id="hero"
      className="silk-paper relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden px-5 pt-20 pb-14 sm:px-10 md:pt-24 md:pb-20"
    >
      {/* Ultra-delicate Islamic lattice backdrop */}
      <div
        aria-hidden="true"
        className="islamic-lattice-light pointer-events-none absolute inset-0 opacity-75"
      />

      {/* Giant rotating architectural rosette behind portrait */}
      <GeometricRosette
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-40 md:left-[68%] md:h-[680px] md:w-[680px] md:opacity-55"
        strokeColor="#B59252"
      />

      {/* Subtle top warm champagne ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(197,164,103,0.16) 0%, rgba(250,246,238,0) 70%)',
        }}
      />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12 lg:gap-16">
        {/* Grand Mughal Arch Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          animate={isReady ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{
            duration: 1.15,
            delay: animStart + 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ y: photoY }}
          className="order-1 flex flex-col items-center md:order-2 md:col-span-6 md:items-end"
        >
          <div className="relative w-full max-w-[min(100%,265px)] sm:max-w-[330px] md:max-w-[360px] lg:max-w-[min(440px,48svh)]">
            {/* Arch apex finial crown */}
            <div className="mb-1 flex justify-center">
              <ArchFinial
                className="h-7 w-24 sm:h-9 sm:w-32"
                strokeColor="#B59252"
              />
            </div>

            <div className="relative">
              {/* Soft warm gold glow behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-t-[999px] opacity-65 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(197,164,103,0.28) 0%, rgba(90,107,82,0.12) 48%, transparent 74%)',
                }}
              />
              {/* Offset antique brass arch hairline */}
              <div
                aria-hidden="true"
                className="arch-clip pointer-events-none absolute -top-2.5 -right-2.5 bottom-2.5 left-2.5 border border-[#C5A467]/60 sm:-top-3.5 sm:-right-3.5 sm:bottom-3.5 sm:left-3.5"
              />
              {/* Main portrait frame */}
              <div className="arch-clip relative aspect-[2/3] w-full overflow-hidden border border-[#C5A467]/45 bg-[#FFFDF9] p-2 shadow-[0_26px_70px_rgba(16,27,20,0.16)] sm:p-3">
                <div className="arch-clip relative h-full w-full overflow-hidden border border-[#1A241D]/10">
                  <OptimizedImage
                    webp={WEDDING_DATA.photos.hero.webp}
                    jpg={WEDDING_DATA.photos.hero.jpg}
                    alt={WEDDING_DATA.photos.hero.alt}
                    priority
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-[50%_22%]"
                  />
                  {/* Subtle velvet edge vignette for editorial depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(16,27,20,0.12)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Editorial Typography Column */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="order-2 flex flex-col items-center text-center md:order-1 md:col-span-6 md:items-start md:text-left"
        >
          {/* Arabic Bismillah Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: animStart,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-3 flex flex-col items-center md:mb-4 md:items-start"
          >
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-xl text-[#9E7C41] sm:text-2xl"
            >
              {WEDDING_DATA.couple.bismillahArabic}
            </p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.34em] text-[#5A6B52] sm:text-[11px]">
              Wedding Invitation
            </p>
          </motion.div>

          {/* Monumental Engraved Serif + Script Couple Names */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1.0,
              delay: animStart + 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-center leading-[0.95] text-[#132018] md:items-start"
          >
            <span className="font-display text-[2.4rem] font-normal tracking-[0.14em] sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              {WEDDING_DATA.couple.bride}
            </span>
            <span className="font-script my-1 flex items-center gap-3 text-4xl text-[#B59252] sm:my-1.5 sm:text-5xl lg:text-6xl">
              <span className="h-[1px] w-8 bg-[#C5A467]/60 md:hidden" />
              <span>&amp;</span>
              <span className="h-[1px] w-8 bg-[#C5A467]/60 md:w-16" />
            </span>
            <span className="font-display text-[2.4rem] font-normal tracking-[0.14em] sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              {WEDDING_DATA.couple.groom}
            </span>
          </motion.h1>

          {/* Poetic Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.85,
              delay: animStart + 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif mt-4 text-xl italic tracking-[0.04em] text-[#435046] sm:mt-5 sm:text-2xl"
          >
            &ldquo;{WEDDING_DATA.couple.tagline}&rdquo;
          </motion.p>

          {/* Two-Day Nikah & Reception Jump Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.9,
              delay: animStart + 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 grid w-full max-w-md grid-cols-2 divide-x divide-[#C5A467]/40 rounded-[14px] border border-[#C5A467]/45 bg-[#FFFDF9]/90 shadow-[0_14px_38px_rgba(19,32,24,0.06)] backdrop-blur-xs sm:mt-8"
          >
            <a
              href="#nikah"
              className="group flex flex-col items-center px-3 py-3.5 text-center transition-colors hover:bg-[#F4EDE0]/70 sm:px-5 sm:py-4 md:items-start md:text-left"
            >
              <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#9E7C41] sm:text-[10px]">
                Day I · Nikah
              </span>
              <span className="font-display mt-1 text-sm font-medium tracking-[0.08em] text-[#132018] sm:text-base">
                {WEDDING_DATA.nikah.shortDate} 2027
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#5A6B52] group-hover:text-[#132018]">
                <MapPin className="h-3 w-3 stroke-[1.7] text-[#B59252]" />
                {WEDDING_DATA.nikah.shortCity}
              </span>
            </a>

            <a
              href="#reception"
              className="group flex flex-col items-center px-3 py-3.5 text-center transition-colors hover:bg-[#F4EDE0]/70 sm:px-5 sm:py-4 md:items-start md:text-left"
            >
              <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#9E7C41] sm:text-[10px]">
                Day II · Reception
              </span>
              <span className="font-display mt-1 text-sm font-medium tracking-[0.08em] text-[#132018] sm:text-base">
                {WEDDING_DATA.reception.shortDate} 2027
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#5A6B52] group-hover:text-[#132018]">
                <MapPin className="h-3 w-3 stroke-[1.7] text-[#B59252]" />
                {WEDDING_DATA.reception.shortCity}
              </span>
            </a>
          </motion.div>

          {/* Subtle Hijri date */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isReady ? { opacity: 1 } : {}}
            transition={{ duration: 0.75, delay: animStart + 0.62 }}
            className="font-serif mt-3.5 text-sm italic tracking-[0.06em] text-[#667368]"
          >
            Nikah: {WEDDING_DATA.nikah.time} · {WEDDING_DATA.nikah.hijriDate}
          </motion.p>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.a
        href="#blessing"
        initial={{ opacity: 0 }}
        animate={isReady ? { opacity: 1 } : {}}
        transition={{ duration: 0.9, delay: animStart + 0.85 }}
        aria-label="Scroll down to sacred verse"
        className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[#5A6B52] transition-colors hover:text-[#132018] sm:bottom-5"
      >
        <span className="text-[9px] font-medium uppercase tracking-[0.34em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 stroke-[1.5]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
