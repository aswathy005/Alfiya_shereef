import { WEDDING_DATA } from '../data/weddingData';
import { ArabesqueDivider, ArchBandSeparator } from './IslamicMotifs';
import { ScrollReveal } from './ScrollReveal';

export function SacredVerseSection() {
  const verse = WEDDING_DATA.sacredVerse;

  return (
    <section
      id="blessing"
      aria-label="Sacred Quranic Verse"
      className="relative overflow-hidden bg-[#132018]"
    >
      {/* Top pointed-arch transition from Hero ivory (#FAF6EE) */}
      <div className="bg-[#FAF6EE]">
        <ArchBandSeparator direction="down" darkColor="#132018" />
      </div>

      {/* Main full-bleed emerald sanctuary band */}
      <div className="relative overflow-hidden bg-[#132018] px-5 py-20 text-center text-[#FAF6EE] sm:px-10 sm:py-28">
        <div
          aria-hidden="true"
          className="islamic-lattice-dark pointer-events-none absolute inset-0 opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(40,62,47,0.65) 0%, rgba(19,32,24,0.85) 60%, rgba(14,23,18,0.96) 100%)',
          }}
        />

        {/* Delicate horizontal brass framing lines */}
        <div className="relative z-10 mx-auto max-w-4xl border-y border-[#C5A467]/30 py-12 sm:py-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center px-3">
            <ScrollReveal delay={0.06} y={14}>
              <p className="font-display text-[10px] font-normal uppercase tracking-[0.38em] text-[#E2CE9F] sm:text-[11px]">
                Sacred Blessing
              </p>
            </ScrollReveal>

            {/* Arabic Quranic Verse (Surah Ar-Rum 30:21) */}
            <ScrollReveal delay={0.14} y={20}>
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic mt-6 text-[1.65rem] leading-[2.05] text-[#F5ECD9] sm:text-3xl sm:leading-[2.1] md:text-[2.15rem]"
              >
                {verse.arabic}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.24} y={12} className="my-6 sm:my-7">
              <ArabesqueDivider light crescent />
            </ScrollReveal>

            <ScrollReveal delay={0.3} y={18}>
              <blockquote className="font-serif max-w-2xl text-xl italic leading-relaxed text-[#E7DFCD] sm:text-2xl">
                &ldquo;{verse.translation}&rdquo;
              </blockquote>
            </ScrollReveal>

            <ScrollReveal delay={0.38} y={12}>
              <cite className="mt-5 block not-italic text-[11px] font-medium uppercase tracking-[0.32em] text-[#C5A467]">
                {verse.reference}
              </cite>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Bottom pointed-arch transition into parchment invitation card (#F4EDE0) */}
      <div className="bg-[#F4EDE0]">
        <ArchBandSeparator direction="up" darkColor="#132018" />
      </div>
    </section>
  );
}
