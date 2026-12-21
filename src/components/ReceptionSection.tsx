import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, Copy, MapPin, Navigation } from 'lucide-react';
import { BotanicalDivider } from './Botanicals';
import { ScrollReveal } from './ScrollReveal';
import { WEDDING_DATA } from '../data/weddingData';

export function ReceptionSection() {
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
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[16px] border border-[#B6955A]/45 bg-[#2A3324] px-6 py-14 text-center text-[#FAF7F0] shadow-[0_24px_70px_rgba(42,51,36,0.16)] sm:rounded-[24px] sm:px-14 sm:py-20"
        >
          {/* Inner hairline border */}
          <div className="pointer-events-none absolute inset-3 rounded-[10px] border border-[#D7C298]/25 sm:inset-5 sm:rounded-[16px]" />

          <div className="relative z-10 flex flex-col items-center">
            <ScrollReveal delay={0.08} y={16}>
              <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#D7C298]">
                Event 02 · Celebration Continues
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.16} y={20}>
              <h2 className="font-serif mt-3 text-3xl font-light tracking-[0.14em] text-[#FAF7F0] sm:text-5xl">
                {reception.event}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.22} y={12} className="my-6">
              <BotanicalDivider light />
            </ScrollReveal>

            {/* Supplied Date only — no invented reception time */}
            <ScrollReveal
              delay={0.28}
              y={20}
              className="mt-1 flex flex-col items-center gap-1.5 border-y border-[#D7C298]/25 px-8 py-5"
            >
              <Calendar className="h-4 w-4 stroke-[1.5] text-[#D7C298]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D7C298]/85">
                Date
              </span>
              <p className="font-serif text-xl font-normal tracking-[0.03em] text-[#FAF7F0] sm:text-2xl">
                {reception.date}
              </p>
            </ScrollReveal>

            {/* Venue */}
            <ScrollReveal delay={0.35} y={22} className="mt-8 flex flex-col items-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D7C298]/45 bg-[#2A3324]/80 text-[#D7C298]">
                <MapPin className="h-5 w-5 stroke-[1.6]" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#D7C298]/85">
                Venue
              </span>
              <h3 className="font-serif mt-1.5 text-2xl font-normal text-[#FAF7F0] sm:text-3xl">
                {reception.venueName}
              </h3>
              <p className="font-serif mt-1 text-lg text-[#FAF7F0]/80">
                {reception.venueLocation}
              </p>
            </ScrollReveal>

            {/* Get Directions + Copy Venue CTA */}
            <ScrollReveal
              delay={0.42}
              y={16}
              className="mt-9 flex flex-wrap items-center justify-center gap-3"
            >
              <motion.a
                href={reception.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D7C298]/75 bg-[#FAF7F0] px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#2A3324] shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-colors duration-300 hover:bg-[#EDE4D3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7C298]"
              >
                <Navigation className="h-3.5 w-3.5 stroke-[1.8]" />
                <span>Get Directions</span>
              </motion.a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7C298]/45 bg-[#2A3324]/70 px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF7F0] transition-colors hover:border-[#D7C298] hover:bg-[#3A4532] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7C298]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 stroke-[2] text-[#D7C298]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 stroke-[1.7] text-[#D7C298]" />
                    <span>Copy Venue</span>
                  </>
                )}
              </button>
            </ScrollReveal>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
