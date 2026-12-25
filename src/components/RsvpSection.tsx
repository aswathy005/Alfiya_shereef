import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArabesqueDivider } from './IslamicMotifs';
import { ScrollReveal } from './ScrollReveal';

type RsvpChoice = 'accept' | 'decline';

interface PopParticle {
  id: number;
  emoji: string;
  x: number;
  y: number;
  rotate: number;
  scale: number;
  delay: number;
}

const HAPPY_PARTICLES: PopParticle[] = [
  { id: 1, emoji: '🎉', x: -96, y: -92, rotate: -22, scale: 0.92, delay: 0.04 },
  { id: 2, emoji: '✨', x: -56, y: -128, rotate: 12, scale: 0.82, delay: 0.08 },
  { id: 3, emoji: '🥰', x: 64, y: -120, rotate: 18, scale: 0.88, delay: 0.06 },
  { id: 4, emoji: '🎊', x: 100, y: -82, rotate: 28, scale: 0.92, delay: 0.02 },
  { id: 5, emoji: '💛', x: -108, y: -22, rotate: -14, scale: 0.78, delay: 0.1 },
  { id: 6, emoji: '✨', x: 108, y: -20, rotate: -10, scale: 0.8, delay: 0.12 },
];

const SAD_PARTICLES: PopParticle[] = [
  { id: 1, emoji: '🥺', x: -85, y: -78, rotate: -12, scale: 0.82, delay: 0.06 },
  { id: 2, emoji: '💧', x: -42, y: -112, rotate: -8, scale: 0.78, delay: 0.1 },
  { id: 3, emoji: '💧', x: 46, y: -108, rotate: 10, scale: 0.78, delay: 0.08 },
  { id: 4, emoji: '🤍', x: 90, y: -72, rotate: 14, scale: 0.8, delay: 0.12 },
];

export function RsvpSection() {
  const [choice, setChoice] = useState<RsvpChoice | null>(null);
  const [burst, setBurst] = useState<{ type: RsvpChoice; key: number } | null>(
    null
  );

  useEffect(() => {
    if (!burst) return;
    const timer = window.setTimeout(() => {
      setBurst((curr) => (curr?.key === burst.key ? null : curr));
    }, 1850);
    return () => window.clearTimeout(timer);
  }, [burst]);

  const handleSelect = (next: RsvpChoice) => {
    setChoice(next);
    setBurst({ type: next, key: Date.now() });
  };

  return (
    <section
      id="rsvp"
      className="silk-paper relative overflow-hidden border-t border-[#C5A467]/25 px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Delicate Islamic lattice wash */}
      <div
        aria-hidden="true"
        className="islamic-lattice-light pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <ScrollReveal delay={0.05} y={18}>
          <h2 className="font-serif text-4xl font-light tracking-[0.02em] text-[#1D3024] sm:text-5xl md:text-[3.4rem]">
            Will you join us?
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.12} y={10} className="my-6 sm:my-7">
          <ArabesqueDivider />
        </ScrollReveal>

        {/* Action Buttons */}
        <ScrollReveal delay={0.18} y={16}>
          <div className="mx-auto grid max-w-xl grid-cols-2 gap-3 sm:gap-5">
            <motion.button
              type="button"
              onClick={() => handleSelect('accept')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-pressed={choice === 'accept'}
              className={`font-display flex min-h-[68px] cursor-pointer items-center justify-center rounded-[2px] border px-3 py-4 text-[10px] font-medium uppercase leading-snug tracking-[0.16em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] sm:min-h-[78px] sm:px-6 sm:text-[11px] sm:tracking-[0.22em] ${
                choice === 'accept'
                  ? 'border-[#132018] bg-[#132018] text-[#FAF6EE] shadow-[0_14px_32px_rgba(19,32,24,0.18)]'
                  : 'border-[#1D3024]/70 bg-[#EFE4E0]/55 text-[#283E2F] hover:border-[#132018] hover:bg-[#1D3024] hover:text-[#FAF6EE]'
              }`}
            >
              Joyfully Accepts
            </motion.button>

            <motion.button
              type="button"
              onClick={() => handleSelect('decline')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-pressed={choice === 'decline'}
              className={`font-display flex min-h-[68px] cursor-pointer items-center justify-center rounded-[2px] border px-3 py-4 text-[10px] font-medium uppercase leading-snug tracking-[0.16em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] sm:min-h-[78px] sm:px-6 sm:text-[11px] sm:tracking-[0.22em] ${
                choice === 'decline'
                  ? 'border-[#5A6B52]/80 bg-[#EDE4D3] text-[#1A241D] shadow-[0_10px_24px_rgba(19,32,24,0.08)]'
                  : 'border-[#C5A467]/50 bg-[#FFFDF9]/80 text-[#5A6B52] hover:border-[#5A6B52]/75 hover:bg-[#F4EDE0] hover:text-[#1A241D]'
              }`}
            >
              Regretfully Declines
            </motion.button>
          </div>
        </ScrollReveal>

        {/* Response Caption */}
        <div className="mt-6 flex min-h-[52px] items-center justify-center">
          <AnimatePresence mode="wait">
            {choice === 'accept' && (
              <motion.p
                key="reply-accept"
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif inline-flex items-center gap-2 text-lg italic text-[#1D3024] sm:text-xl"
              >
                <span aria-hidden="true" className="text-xl not-italic">
                  😊
                </span>
                <span>We can&apos;t wait to celebrate with you!</span>
              </motion.p>
            )}
            {choice === 'decline' && (
              <motion.p
                key="reply-decline"
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif inline-flex items-center gap-2 text-lg italic text-[#435046] sm:text-xl"
              >
                <span aria-hidden="true" className="text-xl not-italic">
                  😢
                </span>
                <span>
                  We&apos;ll truly miss you &mdash; please keep us in your
                  prayers.
                </span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Pop Emoji Overlay Burst (kept outside z-10 stacking context) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
      >
        <AnimatePresence>
          {burst && (
            <motion.div
              key={burst.key}
              className="relative flex items-center justify-center"
            >
              {/* Radial smaller emojis */}
              {(burst.type === 'accept' ? HAPPY_PARTICLES : SAD_PARTICLES).map(
                (p) => (
                  <motion.span
                    key={p.id}
                    initial={{ opacity: 0, scale: 0.2, x: 0, y: 0, rotate: 0 }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      scale: [0.2, p.scale * 1.15, p.scale, p.scale * 0.7],
                      x: p.x,
                      y: p.y,
                      rotate: p.rotate,
                    }}
                    transition={{
                      duration: 1.45,
                      delay: p.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute text-4xl select-none sm:text-5xl"
                  >
                    {p.emoji}
                  </motion.span>
                )
              )}

              {/* Main Center Pop Emoji */}
              <motion.span
                initial={{ opacity: 0, scale: 0.15, y: 24 }}
                animate={
                  burst.type === 'accept'
                    ? {
                        opacity: [0, 1, 1, 0],
                        scale: [0.15, 1.32, 1.05, 0.85],
                        y: [24, -18, -26, -72],
                        rotate: [0, -10, 8, 0],
                      }
                    : {
                        opacity: [0, 1, 1, 0],
                        scale: [0.2, 1.18, 1, 0.88],
                        y: [16, -6, 10, 38],
                        rotate: [0, -8, 8, -4, 0],
                      }
                }
                transition={{
                  duration: 1.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-7xl drop-shadow-[0_18px_36px_rgba(16,27,20,0.22)] select-none sm:text-8xl"
              >
                {burst.type === 'accept' ? '😊' : '😢'}
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
