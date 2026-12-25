import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Utensils,
} from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { NIKAH_GOOGLE_CALENDAR_URL } from '../utils/calendar';
import { ArabesqueDivider, ArchFinial, CornerArabesque } from './IslamicMotifs';
import { ScrollReveal } from './ScrollReveal';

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
      className="silk-paper relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="islamic-lattice-light pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-xl text-center sm:mb-16">
          <ScrollReveal delay={0.05} y={14}>
            <p className="font-display text-[10px] tracking-[0.38em] text-[#9E7C41] uppercase sm:text-[11px]">
              {nikah.chapter}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.14} y={18}>
            <h2 className="font-display mt-3 text-4xl font-normal tracking-[0.2em] text-[#132018] sm:text-5xl">
              {nikah.event}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2} y={10} className="mt-5">
            <ArabesqueDivider />
          </ScrollReveal>
        </div>

        {/* Open Architectural Two-Column Spread */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Left: Mughal-Arched Date & Time Plaque */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[330px] md:col-span-5"
          >
            <div className="mb-1 flex justify-center">
              <ArchFinial className="h-7 w-24" strokeColor="#B59252" />
            </div>
            <div className="relative rounded-t-[200px] rounded-b-[14px] border border-[#C5A467]/60 bg-[#FFFDF9] px-7 pt-14 pb-12 text-center shadow-[0_24px_60px_rgba(19,32,24,0.08)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-t-[192px] rounded-b-[10px] border border-[#C5A467]/30"
              />
              <CornerArabesque className="pointer-events-none absolute bottom-3.5 left-3.5 h-8 w-8 -scale-y-100" />
              <CornerArabesque className="pointer-events-none absolute right-3.5 bottom-3.5 h-8 w-8 scale-[-1]" />

              <div className="relative z-10 flex flex-col items-center">
                <Calendar className="h-4 w-4 stroke-[1.6] text-[#B59252]" />
                <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#5A6B52]">
                  Sunday
                </span>
                <p className="font-serif my-1 text-7xl leading-none font-light text-[#132018]">
                  17
                </p>
                <p className="font-display text-sm tracking-[0.24em] text-[#9E7C41] uppercase">
                  January 2027
                </p>
                <p className="font-serif mt-1.5 text-base italic text-[#5A6B52]">
                  ({nikah.hijriDate})
                </p>

                <div className="my-6 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#C5A467]/65 to-transparent" />

                <Clock className="h-4 w-4 stroke-[1.6] text-[#B59252]" />
                <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#5A6B52]">
                  Time
                </span>
                <p className="font-display mt-1 text-2xl font-normal tracking-[0.1em] text-[#132018]">
                  {nikah.time}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Open Venue & Hospitality Narrative */}
          <ScrollReveal
            delay={0.18}
            y={22}
            className="flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A467]/55 bg-[#FFFDF9] text-[#9E7C41] shadow-xs">
              <MapPin className="h-5 w-5 stroke-[1.6]" />
            </div>

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9E7C41]">
              The Venue
            </span>

            <h3 className="font-serif mt-2 max-w-lg text-3xl font-medium leading-snug text-[#132018] sm:text-4xl">
              {nikah.venueName}
            </h3>
            <p className="font-serif mt-1.5 text-xl text-[#5A6B52]">
              {nikah.venueLocation}
            </p>

            {/* Hospitality note */}
            <div className="mt-6 flex items-center gap-3 border-y border-[#C5A467]/35 py-3.5 text-[#1A241D] md:w-full md:max-w-md">
              <Utensils className="h-4 w-4 shrink-0 stroke-[1.6] text-[#B59252]" />
              <span className="font-serif text-base italic sm:text-lg">
                {nikah.lunchNote}
              </span>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <motion.a
                href={nikah.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#132018] bg-[#132018] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6EE] shadow-[0_12px_30px_rgba(19,32,24,0.18)] transition-colors hover:bg-[#1D3024] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467]"
              >
                <Navigation className="h-3.5 w-3.5 stroke-[1.8] text-[#E2CE9F]" />
                <span>Get Directions</span>
              </motion.a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C5A467]/65 bg-[#FFFDF9] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#132018] transition-colors hover:border-[#9E7C41] hover:bg-[#F4EDE0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 stroke-[2] text-[#5A6B52]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 stroke-[1.7] text-[#9E7C41]" />
                    <span>Copy Venue</span>
                  </>
                )}
              </button>

              <a
                href={NIKAH_GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A6B52] transition-colors hover:text-[#132018]"
              >
                <CalendarPlus className="h-3.5 w-3.5 stroke-[1.7] text-[#B59252]" />
                <span>Save Date</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
