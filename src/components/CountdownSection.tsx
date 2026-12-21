import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';
import { BotanicalDivider } from './Botanicals';
import { ScrollReveal } from './ScrollReveal';
import { WEDDING_DATA } from '../data/weddingData';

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
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      completed: true,
    };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    completed: false,
  };
}

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' +
  encodeURIComponent('Nikah of Alfiya & Shereef') +
  '&dates=20270117T053000Z/20270117T093000Z' +
  '&location=' +
  encodeURIComponent(
    'Paradise International Convention Centre, Koorikuzhi, Thrissur'
  ) +
  '&details=' +
  encodeURIComponent(
    'Nikah at 11:00 AM followed by Lunch at Paradise International Convention Centre, Koorikuzhi, Thrissur.'
  );

function downloadIcsCalendar() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Alfiya & Shereef//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    'UID:alfiya-shereef-nikah-2027@wedding',
    'DTSTAMP:20261220T000000Z',
    'DTSTART:20270117T053000Z',
    'DTEND:20270117T093000Z',
    'SUMMARY:Nikah of Alfiya & Shereef',
    'LOCATION:Paradise International Convention Centre, Koorikuzhi, Thrissur',
    'DESCRIPTION:Nikah at 11:00 AM followed by Lunch at Paradise International Convention Centre, Koorikuzhi.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Alfiya-Shereef-Nikah.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function CountdownUnit({
  value,
  label,
  padDigits = 2,
  delay = 0,
}: {
  value: number;
  label: string;
  padDigits?: number;
  delay?: number;
}) {
  const formatted = String(value).padStart(padDigits, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center rounded-[14px] border border-[#B6955A]/35 bg-[#FFFDF8]/95 px-3 py-5 shadow-[0_12px_32px_rgba(42,51,36,0.06)] backdrop-blur-xs sm:px-6 sm:py-7"
    >
      <div className="relative flex h-12 items-center justify-center overflow-hidden sm:h-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl font-light tabular-nums tracking-[0.04em] text-[#2A3324] sm:text-5xl md:text-6xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.26em] text-[#5E6D50] sm:text-xs">
        {label}
      </span>
    </motion.div>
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
      className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-24"
    >
      {/* Subtle botanical sage watercolor mist behind countdown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 58%, rgba(138, 150, 121, 0.14) 0%, rgba(215, 194, 152, 0.08) 38%, rgba(255, 255, 255, 0) 68%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#5E6D50]">
          Counting Down To The Blessed Day
        </p>
        <h2 className="font-serif mt-3 text-3xl font-light tracking-[0.04em] text-[#2A3324] sm:text-4xl">
          {WEDDING_DATA.couple.dateDisplay}
        </h2>

        <BotanicalDivider className="my-6 sm:my-7" />

        {timeLeft.completed ? (
          <p className="font-serif mb-6 text-xl italic text-[#5E6D50] sm:text-2xl">
            Alhamdulillah — The wedding day has arrived.
          </p>
        ) : null}

        <div className="mx-auto grid max-w-2xl grid-cols-4 gap-2.5 sm:gap-5">
          <CountdownUnit value={timeLeft.days} label="Days" padDigits={2} delay={0.05} />
          <CountdownUnit value={timeLeft.hours} label="Hours" delay={0.14} />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" delay={0.23} />
          <CountdownUnit value={timeLeft.seconds} label="Seconds" delay={0.32} />
        </div>

        {/* Save the Date Calendar Actions (inspired by reference) */}
        <ScrollReveal
          delay={0.25}
          y={16}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row"
        >
          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#3A4532] bg-[#3A4532] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF7F0] shadow-[0_8px_24px_rgba(42,51,36,0.14)] transition-colors hover:bg-[#2A3324] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50]"
          >
            <CalendarPlus className="h-3.5 w-3.5 stroke-[1.7]" />
            <span>Add to Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={downloadIcsCalendar}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B6955A]/60 bg-[#FFFDF8] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#2A3324] transition-colors hover:border-[#B6955A] hover:bg-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50]"
          >
            <CalendarPlus className="h-3.5 w-3.5 stroke-[1.7] text-[#B6955A]" />
            <span>Apple / Outlook Calendar</span>
          </button>
        </ScrollReveal>
      </motion.div>
    </section>
  );
}
