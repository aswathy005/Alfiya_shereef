import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, Clock, Copy, MapPin, Navigation, Utensils } from 'lucide-react';
import { BotanicalDivider } from './Botanicals';
import { ScrollReveal } from './ScrollReveal';
import { WEDDING_DATA } from '../data/weddingData';

function CornerDiamond({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`pointer-events-none absolute h-7 w-7 text-[#B6955A]/70 sm:h-9 sm:w-9 ${className}`}
      aria-hidden="true"
    >
      <path d="M2 2 H22 M2 2 V22" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M11 6 L16 11 L11 16 L6 11 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="#FAF7F0"
      />
    </svg>
  );
}

export function NikahSection() {
  const nikah = WEDDING_DATA.nikah;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${nikah.venueName}, ${nikah.venueLocation}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <section
      id="nikah"
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[16px] border border-[#B6955A]/45 bg-[#FFFDF8] px-6 py-12 shadow-[0_24px_60px_rgba(42,51,36,0.07)] sm:rounded-[24px] sm:px-14 sm:py-16"
        >
          {/* Inner inset architectural frame with geometric corner medallions */}
          <div className="pointer-events-none absolute inset-3 rounded-[10px] border border-[#8A9679]/30 sm:inset-5 sm:rounded-[16px]" />
          <CornerDiamond className="top-5 left-5 sm:top-7 sm:left-7" />
          <CornerDiamond className="top-5 right-5 rotate-90 sm:top-7 sm:right-7" />
          <CornerDiamond className="right-5 bottom-5 rotate-180 sm:right-7 sm:bottom-7" />
          <CornerDiamond className="bottom-5 left-5 -rotate-90 sm:bottom-7 sm:left-7" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <ScrollReveal delay={0.08} y={16}>
              <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#5E6D50]">
                Event 01 · The Ceremony
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.16} y={20}>
              <h2 className="font-serif mt-3 text-4xl font-light tracking-[0.16em] text-[#2A3324] sm:text-5xl">
                {nikah.event}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.22} y={12} className="my-6">
              <BotanicalDivider />
            </ScrollReveal>

            {/* Horizontal 2-panel luxury card grid on desktop */}
            <div className="mt-2 grid w-full grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch md:gap-8">
              {/* Left panel: Date & Time */}
              <ScrollReveal
                delay={0.28}
                y={20}
                className="flex flex-col justify-center gap-6 rounded-[12px] border border-[#B6955A]/25 bg-[#FAF7F0]/70 px-6 py-7 md:col-span-5"
              >
                <div className="flex flex-col items-center gap-1.5">
                  <Calendar className="h-4 w-4 stroke-[1.5] text-[#B6955A]" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#5A5F53]">
                    Date
                  </span>
                  <p className="font-serif text-xl font-medium text-[#2A3324]">
                    {nikah.date}
                  </p>
                  <p className="font-serif text-sm italic text-[#5E6D50]">
                    ({nikah.hijriDate})
                  </p>
                </div>

                <div className="mx-auto h-[1px] w-20 bg-[#B6955A]/30" />

                <div className="flex flex-col items-center gap-1.5">
                  <Clock className="h-4 w-4 stroke-[1.5] text-[#B6955A]" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#5A5F53]">
                    Time
                  </span>
                  <p className="font-serif text-2xl font-medium text-[#2A3324]">
                    {nikah.time}
                  </p>
                </div>
              </ScrollReveal>

              {/* Right panel: Venue, Lunch & Directions */}
              <ScrollReveal
                delay={0.35}
                y={22}
                className="flex flex-col items-center justify-center rounded-[12px] border border-[#8A9679]/25 bg-[#FAF7F0]/40 px-6 py-7 md:col-span-7"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#B6955A]/45 bg-[#FFFDF8] text-[#5E6D50] shadow-xs">
                  <MapPin className="h-5 w-5 stroke-[1.6]" />
                </div>
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#5A5F53]">
                  Venue
                </span>
                <h3 className="font-serif mt-1.5 max-w-md text-2xl font-medium leading-snug text-[#2A3324] sm:text-3xl">
                  {nikah.venueName}
                </h3>
                <p className="font-serif mt-1 text-lg text-[#5E6D50]">
                  {nikah.venueLocation}
                </p>

                <div className="mt-6 inline-flex max-w-md items-center gap-2.5 rounded-full border border-[#8A9679]/30 bg-[#FFFDF8] px-4 py-2 text-sm text-[#3A4532]">
                  <Utensils className="h-4 w-4 shrink-0 stroke-[1.5] text-[#B6955A]" />
                  <span className="font-serif text-base">
                    {nikah.lunchNote}
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                  <motion.a
                    href={nikah.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#B6955A]/70 bg-[#3A4532] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF7F0] shadow-[0_10px_28px_rgba(42,51,36,0.16)] transition-colors duration-300 hover:bg-[#2A3324] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50]"
                  >
                    <Navigation className="h-3.5 w-3.5 stroke-[1.8]" />
                    <span>Get Directions</span>
                  </motion.a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B6955A]/55 bg-[#FFFDF8] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3A4532] transition-colors hover:border-[#B6955A] hover:bg-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 stroke-[2] text-[#5E6D50]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 stroke-[1.7] text-[#B6955A]" />
                        <span>Copy Venue</span>
                      </>
                    )}
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
