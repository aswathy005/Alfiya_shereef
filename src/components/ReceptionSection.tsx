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
} from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { RECEPTION_GOOGLE_CALENDAR_URL } from '../utils/calendar';
import {
  ArabesqueDivider,
  ArchBandSeparator,
  ArchFinial,
  CornerArabesque,
  HangingLantern,
} from './IslamicMotifs';
import { ScrollReveal } from './ScrollReveal';

const STAR_POINTS = [
  { left: '12%', top: '24%', delay: 0.2 },
  { left: '22%', top: '62%', delay: 1.4 },
  { left: '34%', top: '18%', delay: 0.8 },
  { left: '68%', top: '22%', delay: 1.9 },
  { left: '78%', top: '66%', delay: 0.6 },
  { left: '88%', top: '28%', delay: 1.2 },
];

export function ReceptionSection({
  hideTopArch = false,
}: {
  hideTopArch?: boolean;
}) {
  const reception = WEDDING_DATA.reception;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${reception.venueName}, ${reception.venueLocation}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <section
      id="reception"
      className="relative overflow-hidden bg-[#101B14] text-[#FAF6EE]"
    >
      {/* Optional top arch transition from ivory when not preceded by dark photo interlude */}
      {!hideTopArch && (
        <div className="bg-[#FAF6EE]">
          <ArchBandSeparator direction="down" darkColor="#101B14" />
        </div>
      )}

      {/* Main full-bleed midnight emerald evening banquet canvas */}
      <div className="relative overflow-hidden bg-[#101B14] px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32">
        <div
          aria-hidden="true"
          className="islamic-lattice-dark pointer-events-none absolute inset-0 opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(34,56,42,0.72) 0%, rgba(16,27,20,0.88) 62%, rgba(10,17,13,0.98) 100%)',
          }}
        />

        {/* Delicate twinkling starlight specks */}
        {STAR_POINTS.map((star, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            animate={{ opacity: [0.18, 0.78, 0.18], scale: [0.85, 1.2, 0.85] }}
            transition={{
              duration: 3.8 + idx * 0.4,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ left: star.left, top: star.top }}
            className="pointer-events-none absolute h-1 w-1 rounded-full bg-[#E2CE9F]"
          />
        ))}

        {/* Hanging Brass Fanoos Lanterns */}
        <HangingLantern
          className="absolute top-0 left-3 hidden sm:left-10 sm:block lg:left-20"
          chainHeight={68}
          swayDuration={6.4}
          swayAngle={2.2}
        />
        <HangingLantern
          className="absolute top-0 right-3 hidden sm:right-10 sm:block lg:right-20"
          chainHeight={96}
          swayDuration={7.2}
          swayAngle={2.5}
        />
        {/* Subtle smaller single lantern peeking on mobile top-right */}
        <HangingLantern
          className="absolute top-0 right-2 origin-top scale-[0.65] sm:hidden"
          chainHeight={24}
          swayDuration={6.2}
          swayAngle={2}
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <ScrollReveal delay={0.05} y={14}>
            <p className="font-display text-[10px] tracking-[0.38em] text-[#E2CE9F] uppercase sm:text-[11px]">
              {reception.chapter}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.14} y={18}>
            <h2 className="font-display mt-3 text-3xl font-normal tracking-[0.18em] text-[#FAF6EE] sm:text-5xl">
              {reception.event}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2} y={10} className="mt-5 mb-10 sm:mb-12">
            <ArabesqueDivider light crescent />
          </ScrollReveal>

          {/* Mughal-Arched Evening Reception Sanctuary Frame */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[560px]"
          >
            <div className="mb-1.5 flex justify-center">
              <ArchFinial className="h-8 w-28" strokeColor="#E2CE9F" />
            </div>

            <div className="relative overflow-hidden rounded-t-[240px] rounded-b-[16px] border border-[#C5A467]/55 bg-[#132018]/88 px-6 pt-16 pb-14 shadow-[0_28px_80px_rgba(0,0,0,0.42)] backdrop-blur-xs sm:rounded-t-[280px] sm:px-14 sm:pt-20 sm:pb-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-t-[230px] rounded-b-[12px] border border-[#E2CE9F]/22 sm:inset-4 sm:rounded-t-[268px]"
              />
              <CornerArabesque
                className="pointer-events-none absolute bottom-4 left-4 h-10 w-10 -scale-y-100 sm:bottom-5 sm:left-5 sm:h-12 sm:w-12"
                strokeColor="#E2CE9F"
              />
              <CornerArabesque
                className="pointer-events-none absolute right-4 bottom-4 h-10 w-10 scale-[-1] sm:right-5 sm:bottom-5 sm:h-12 sm:w-12"
                strokeColor="#E2CE9F"
              />

              <div className="relative z-10 flex flex-col items-center">
                <Calendar className="h-4 w-4 stroke-[1.5] text-[#E2CE9F]" />
                <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#E2CE9F]/85">
                  Monday
                </span>
                <p className="font-serif gold-foil-text my-1 text-7xl leading-none font-light sm:text-8xl">
                  18
                </p>
                <p className="font-display text-sm tracking-[0.26em] text-[#FAF6EE] uppercase sm:text-base">
                  January 2027
                </p>

                <div className="my-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C5A467]/70 to-transparent" />

                <Clock className="h-4 w-4 stroke-[1.5] text-[#E2CE9F]" />
                <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#C5A467]">
                  Time
                </span>
                <p className="font-display mt-1.5 text-lg font-normal tracking-[0.12em] text-[#FAF6EE] sm:text-xl">
                  {reception.time}
                </p>

                <div className="my-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C5A467]/70 to-transparent" />

                {/* Venue */}
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A467]/50 bg-[#0E1712]/70 text-[#E2CE9F]">
                  <MapPin className="h-5 w-5 stroke-[1.6]" />
                </div>
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C5A467]">
                  Venue
                </span>
                <h3 className="font-serif mt-2 text-3xl font-normal text-[#FAF6EE] sm:text-4xl">
                  {reception.venueName}
                </h3>
                <p className="font-serif mt-1 text-xl text-[#E7DFCD]/85">
                  {reception.venueLocation}
                </p>

                {/* Actions */}
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <motion.a
                    href={reception.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#E2CE9F]/80 bg-gradient-to-r from-[#B89552] via-[#D8BE86] to-[#B89552] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E1712] shadow-[0_12px_32px_rgba(0,0,0,0.3)] transition-all hover:shadow-[0_14px_36px_rgba(197,164,103,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2CE9F]"
                  >
                    <Navigation className="h-3.5 w-3.5 stroke-[2]" />
                    <span>Get Directions</span>
                  </motion.a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C5A467]/50 bg-[#0E1712]/65 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6EE] transition-colors hover:border-[#E2CE9F] hover:bg-[#1D3024] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2CE9F]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 stroke-[2] text-[#E2CE9F]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 stroke-[1.7] text-[#E2CE9F]" />
                        <span>Copy Venue</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={RECEPTION_GOOGLE_CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5A467] transition-colors hover:text-[#E2CE9F]"
                >
                  <CalendarPlus className="h-3.5 w-3.5 stroke-[1.6]" />
                  <span>Add Reception to Google Calendar</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom arch transition into parchment gallery (#F4EDE0) */}
      <div className="bg-[#F4EDE0]">
        <ArchBandSeparator direction="up" darkColor="#101B14" />
      </div>
    </section>
  );
}
