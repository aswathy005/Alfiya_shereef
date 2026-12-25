import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  NIKAH_GOOGLE_CALENDAR_URL,
  downloadWeddingIcs,
} from '../utils/calendar';
import { ArabesqueDivider } from './IslamicMotifs';
import { ScrollReveal } from './ScrollReveal';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function calculateTimeLeft(targetTimestamp: number): TimeLeft {
  const now = Date.now();
  const diff = targetTimestamp - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    completed: false,
  };
}

function CountdownUnit({
  value,
  label,
  padDigits = 2,
}: {
  value: number;
  label: string;
  padDigits?: number;
}) {
  const formatted = String(value).padStart(padDigits, '0');

  return (
    <div className="flex flex-col items-center px-2 py-5 sm:px-6 sm:py-7">
      <div className="relative flex h-12 items-center justify-center overflow-hidden sm:h-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl font-light tabular-nums tracking-[0.04em] text-[#132018] sm:text-5xl md:text-6xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[9px] font-medium uppercase tracking-[0.28em] text-[#9E7C41] sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

export function CountdownSection() {
  const targetTimestamp = new Date(WEDDING_DATA.couple.nikahTargetIso).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(targetTimestamp)
  );

  useEffect(() => {
    const update = () => {
      const next = calculateTimeLeft(targetTimestamp);
      setTimeLeft(next);
      return next.completed;
    };

    if (update()) return;

    const timer = window.setInterval(() => {
      if (update()) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  return (
    <section
      id="countdown"
      className="silk-paper relative overflow-hidden border-y border-[#C5A467]/25 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(197,164,103,0.12) 0%, transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <ScrollReveal delay={0.05} y={14}>
          <p className="font-display text-[10px] tracking-[0.38em] text-[#9E7C41] uppercase sm:text-[11px]">
            Save The Dates
          </p>
          <h2 className="font-serif mt-3 text-3xl font-light tracking-[0.03em] text-[#132018] sm:text-4xl">
            Counting Down to the Blessed Nikah
          </h2>
          <p className="font-serif mt-1.5 text-base italic text-[#5A6B52] sm:text-lg">
            {WEDDING_DATA.nikah.date} · {WEDDING_DATA.nikah.hijriDate}
          </p>
        </ScrollReveal>

        <ArabesqueDivider className="my-6 sm:my-8" />

        {timeLeft.completed ? (
          <p className="font-serif mb-6 text-xl italic text-[#5A6B52] sm:text-2xl">
            Alhamdulillah — The wedding day has arrived.
          </p>
        ) : null}

        {/* Open architectural 4-column hairline ledger (no separate card clutter) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto grid max-w-2xl grid-cols-4 divide-x divide-[#C5A467]/35 border-y border-[#C5A467]/40 bg-[#FFFDF9]/55"
        >
          <CountdownUnit value={timeLeft.days} label="Days" />
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <CountdownUnit value={timeLeft.seconds} label="Seconds" />
        </motion.div>

        {/* Calendar Save Actions */}
        <ScrollReveal
          delay={0.22}
          y={14}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row"
        >
          <a
            href={NIKAH_GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full border border-[#132018] bg-[#132018] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF6EE] shadow-[0_10px_28px_rgba(19,32,24,0.16)] transition-colors hover:bg-[#1D3024] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] sm:w-auto sm:text-[11px]"
          >
            <CalendarPlus className="h-3.5 w-3.5 stroke-[1.7] text-[#E2CE9F]" />
            <span>Add Nikah to Calendar</span>
          </a>

          <button
            type="button"
            onClick={downloadWeddingIcs}
            className="inline-flex w-full max-w-[260px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C5A467]/70 bg-[#FFFDF9] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#132018] transition-colors hover:border-[#9E7C41] hover:bg-[#F4EDE0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] sm:w-auto sm:text-[11px]"
          >
            <CalendarPlus className="h-3.5 w-3.5 stroke-[1.7] text-[#9E7C41]" />
            <span>Save Both Dates (.ics)</span>
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
