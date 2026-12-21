import { motion } from 'framer-motion';
import { BotanicalCornerSprig, BotanicalDivider } from './Botanicals';
import { ScrollReveal } from './ScrollReveal';

export function SacredVerseSection() {
  return (
    <section
      aria-label="Sacred Quranic Verse"
      className="relative overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[20px] border border-[#B6955A]/35 bg-[#FAF7F0]/80 px-6 py-12 text-center shadow-[0_18px_50px_rgba(42,51,36,0.05)] sm:px-14 sm:py-16"
        >
          {/* Soft sage & champagne botanical mist inside card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(138, 150, 121, 0.12) 0%, rgba(215, 194, 152, 0.08) 48%, rgba(250, 247, 240, 0) 75%)',
            }}
          />

          <BotanicalCornerSprig
            className="pointer-events-none absolute top-2 right-2 h-20 w-20 text-[#8A9679]/70 sm:top-3 sm:right-3 sm:h-24 sm:w-24"
            delay={0.15}
          />
          <BotanicalCornerSprig
            className="pointer-events-none absolute bottom-2 left-2 h-20 w-20 text-[#8A9679]/70 sm:bottom-3 sm:left-3 sm:h-24 sm:w-24"
            mirrored
            delay={0.25}
          />

          <div className="relative z-10 flex flex-col items-center">
            <ScrollReveal delay={0.05} y={14}>
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#5E6D50] sm:text-[11px]">
                Sacred Verse
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15} y={20}>
              <blockquote className="font-serif mt-5 max-w-xl text-xl italic leading-relaxed text-[#2A3324] sm:text-2xl">
                &ldquo;And of His signs is that He created for you from yourselves
                mates that you may find tranquility in them; and He placed
                between you affection and mercy.&rdquo;
              </blockquote>
            </ScrollReveal>

            <ScrollReveal delay={0.25} y={12} className="my-5">
              <BotanicalDivider />
            </ScrollReveal>

            <ScrollReveal delay={0.3} y={12}>
              <cite className="not-italic text-[11px] font-medium uppercase tracking-[0.3em] text-[#5E6D50]">
                Surah Ar-Rum · 30:21
              </cite>
            </ScrollReveal>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
