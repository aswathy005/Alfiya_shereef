import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, RotateCcw, Share2 } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { ArabesqueDivider } from './IslamicMotifs';
import { OptimizedImage } from './OptimizedImage';
import { ScrollReveal } from './ScrollReveal';

export function ClosingSection({ onReplay }: { onReplay?: () => void }) {
  const closing = WEDDING_DATA.closing;
  const photo = WEDDING_DATA.photos.closing;
  const [shared, setShared] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Alfiya & Shereef — Nikah & Reception',
      text: 'You are cordially invited to the Nikah (17 Jan 2027, Thrissur) and Wedding Reception (18 Jan 2027, Palakkad) of Alfiya & Shereef.',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShared(true);
        window.setTimeout(() => setShared(false), 2400);
      }
    } catch {
      // User dismissed share dialog or clipboard blocked
    }
  };

  return (
    <footer
      id="closing"
      className="silk-paper relative overflow-hidden border-t border-[#C5A467]/30 pt-20 pb-0 sm:pt-28"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        {/* Sunnah Wedding Dua */}
        <ScrollReveal delay={0.05} y={16}>
          <p className="font-display text-[10px] tracking-[0.38em] text-[#9E7C41] uppercase sm:text-[11px]">
            A Prayer for the Couple
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic mt-4 text-2xl leading-[2] text-[#1D3024] sm:text-3xl sm:leading-[2]"
          >
            {closing.duaArabic}
          </p>
          <p className="font-serif mx-auto mt-2 max-w-lg text-base italic leading-relaxed text-[#5A6B52] sm:text-lg">
            &ldquo;{closing.duaTranslation}&rdquo;
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.14} y={10} className="my-7">
          <ArabesqueDivider crescent />
        </ScrollReveal>

        {/* Closing Quote & Message */}
        <ScrollReveal delay={0.2} y={20}>
          <h2 className="font-serif text-3xl font-light leading-snug text-[#132018] sm:text-5xl">
            &ldquo;{closing.headline}&rdquo;
          </h2>
          <p className="font-serif mx-auto mt-4 max-w-xl text-lg italic leading-relaxed text-[#435046] sm:text-xl">
            {closing.message}
          </p>
        </ScrollReveal>

        {/* Sign-Off */}
        <ScrollReveal delay={0.28} y={16} className="mt-8 space-y-1">
          <p className="font-script text-3xl text-[#B59252] sm:text-4xl">
            {closing.signOff}
          </p>
          <p className="font-display text-lg font-normal tracking-[0.22em] text-[#132018] sm:text-2xl">
            {closing.names}
          </p>
        </ScrollReveal>

        {/* Utility Action Buttons */}
        <ScrollReveal
          delay={0.34}
          y={14}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#132018] bg-[#132018] px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF6EE] shadow-[0_10px_26px_rgba(19,32,24,0.16)] transition-colors hover:bg-[#1D3024] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] sm:text-[11px]"
          >
            {shared ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2] text-[#E2CE9F]" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5 stroke-[1.7] text-[#E2CE9F]" />
                <span>Share Invitation</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C5A467]/65 bg-[#FFFDF9] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#132018] transition-colors hover:border-[#9E7C41] hover:bg-[#F4EDE0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] sm:text-[11px]"
          >
            <ArrowUp className="h-3.5 w-3.5 stroke-[1.7] text-[#9E7C41]" />
            <span>Back to Top</span>
          </button>

          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#5A6B52]/35 bg-transparent px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#5A6B52] transition-colors hover:border-[#132018] hover:text-[#132018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] sm:text-[11px]"
            >
              <RotateCcw className="h-3.5 w-3.5 stroke-[1.7]" />
              <span>Replay Opening</span>
            </button>
          )}
        </ScrollReveal>
      </div>

      {/* Seamless blended shoreline portrait melting into silk-ivory */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto -mt-4 w-full max-w-[600px] sm:-mt-10"
      >
        <div className="horizon-fade-mask relative mx-auto aspect-[3/3.3] w-full overflow-hidden mix-blend-multiply sm:aspect-[4/3.5]">
          <OptimizedImage
            webp={photo.webp}
            jpg={photo.jpg}
            alt={photo.alt}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-[50%_78%]"
          />
        </div>
        {/* Soft ivory side feathers so ocean/sand edges dissolve gracefully */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#FAF6EE] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#FAF6EE] to-transparent sm:w-28"
        />
      </motion.div>

      {/* Deep emerald colophon bar */}
      <div className="relative z-10 border-t border-[#C5A467]/30 bg-[#101B14] px-4 py-5 text-center text-[#E2CE9F]/80">
        <p className="font-display text-[10px] tracking-[0.34em] uppercase">
          Alfiya &amp; Shereef · 17–18 January 2027 · Kerala
        </p>
      </div>
    </footer>
  );
}
