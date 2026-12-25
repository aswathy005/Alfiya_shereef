import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { ArabesqueDivider, ArchFinial, CornerArabesque } from './IslamicMotifs';
import { ScrollReveal } from './ScrollReveal';

export function InvitationCardSection() {
  const card = WEDDING_DATA.invitationCard;

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-[#F4EDE0] px-4 py-20 sm:px-8 sm:py-28 lg:py-32"
    >
      {/* Subtle warm radial light behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255,253,249,0.75) 0%, rgba(244,237,224,0) 68%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Section Eyebrow */}
        <ScrollReveal delay={0.04} y={14} className="mb-8 text-center sm:mb-10">
          <p className="font-display text-[10px] tracking-[0.38em] text-[#9E7C41] uppercase sm:text-[11px]">
            The Formal Invitation
          </p>
        </ScrollReveal>

        {/* Mughal-arched Letterpress Folio Card */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-[660px]"
        >
          {/* Crown finial centered over arch */}
          <div className="mb-1.5 flex justify-center">
            <ArchFinial className="h-8 w-28 sm:h-10 sm:w-36" strokeColor="#B59252" />
          </div>

          <div className="relative overflow-hidden rounded-t-[260px] rounded-b-[16px] border border-[#C5A467]/55 bg-[#FFFDF9] px-6 pt-16 pb-14 shadow-[0_28px_80px_rgba(19,32,24,0.1)] sm:rounded-t-[330px] sm:px-14 sm:pt-24 sm:pb-16">
            {/* Inner delicate double hairline arch frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-t-[250px] rounded-b-[12px] border border-[#C5A467]/35 sm:inset-4 sm:rounded-t-[316px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[20px] rounded-t-[242px] rounded-b-[8px] border border-[#5A6B52]/18 sm:inset-[26px] sm:rounded-t-[306px]"
            />

            {/* Soft champagne paper vignette inside top arch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-52"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(197,164,103,0.11) 0%, transparent 72%)',
              }}
            />

            {/* Lower corner geometric arabesque brackets */}
            <CornerArabesque className="pointer-events-none absolute bottom-4 left-4 h-11 w-11 -scale-y-100 sm:bottom-6 sm:left-6 sm:h-14 sm:w-14" />
            <CornerArabesque className="pointer-events-none absolute right-4 bottom-4 h-11 w-11 scale-[-1] sm:right-6 sm:bottom-6 sm:h-14 sm:w-14" />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Arabic Salam */}
              <ScrollReveal delay={0.08} y={16}>
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-3xl leading-relaxed text-[#1D3024] sm:text-4xl"
                >
                  {card.arabicGreeting}
                </p>
              </ScrollReveal>

              {/* Bismillah translation */}
              <ScrollReveal delay={0.14} y={14}>
                <p className="font-serif mt-2.5 max-w-md text-base italic leading-relaxed text-[#5A6B52] sm:text-lg">
                  &ldquo;{card.bismillahTranslation}&rdquo;
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2} y={10} className="my-6 sm:my-7">
                <ArabesqueDivider />
              </ScrollReveal>

              {/* Bride's parents & address */}
              <ScrollReveal delay={0.24} y={18} className="space-y-1.5 text-[#1A241D]">
                <p className="font-display text-base font-medium tracking-[0.06em] sm:text-lg">
                  {card.hosts}
                </p>
                <p className="font-serif text-base text-[#435046] sm:text-lg">
                  {card.hostsAddress}
                </p>
                <p className="pt-1 text-xs tracking-[0.16em] text-[#5A6B52]">
                  <a
                    href={`tel:${card.hostsPhone}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A467]/40 bg-[#FAF6EE] px-3.5 py-1 transition-colors hover:border-[#C5A467] hover:text-[#132018]"
                  >
                    <Phone className="h-3 w-3 stroke-[1.7] text-[#B59252]" />
                    <span>Ph: {card.hostsPhone}</span>
                  </a>
                </p>
              </ScrollReveal>

              {/* Formal invitation wording */}
              <ScrollReveal delay={0.3} y={18}>
                <p className="font-serif mt-7 max-w-md text-base italic leading-relaxed text-[#435046] sm:mt-8 sm:text-xl">
                  {card.inviteLine}
                </p>
              </ScrollReveal>

              {/* Couple Names */}
              <ScrollReveal
                delay={0.36}
                y={22}
                className="my-7 flex flex-col items-center sm:my-9"
              >
                <h2 className="font-display text-4xl font-normal tracking-[0.14em] text-[#132018] sm:text-5xl">
                  {card.brideName}
                </h2>
                <span className="my-2 flex items-center gap-3">
                  <span className="h-[1px] w-10 bg-[#C5A467]/55" />
                  <span className="font-script text-3xl text-[#B59252] sm:text-4xl">
                    {card.connector}
                  </span>
                  <span className="h-[1px] w-10 bg-[#C5A467]/55" />
                </span>
                <h2 className="font-display text-4xl font-normal tracking-[0.14em] text-[#132018] sm:text-5xl">
                  {card.groomName}
                </h2>
              </ScrollReveal>

              {/* Groom's parents & address */}
              <ScrollReveal delay={0.42} y={18} className="space-y-1.5 text-[#1A241D]">
                <p className="font-serif text-lg font-medium tracking-[0.02em] sm:text-xl">
                  {card.groomParents}
                </p>
                <p className="font-serif text-base text-[#435046] sm:text-lg">
                  {card.groomAddress}
                </p>
              </ScrollReveal>

              {/* Quick two-day reminder links inside card */}
              <ScrollReveal
                delay={0.46}
                y={14}
                className="mt-8 grid w-full max-w-md grid-cols-2 divide-x divide-[#C5A467]/35 border-y border-[#C5A467]/35 py-3.5"
              >
                <a
                  href="#nikah"
                  className="flex flex-col items-center px-2 transition-colors hover:text-[#9E7C41]"
                >
                  <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#9E7C41]">
                    Nikah
                  </span>
                  <span className="font-serif mt-0.5 text-sm font-medium text-[#132018] sm:text-base">
                    17 Jan · 11:00 AM
                  </span>
                </a>
                <a
                  href="#reception"
                  className="flex flex-col items-center px-2 transition-colors hover:text-[#9E7C41]"
                >
                  <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#9E7C41]">
                    Reception
                  </span>
                  <span className="font-serif mt-0.5 text-sm font-medium text-[#132018] sm:text-base">
                    18 Jan · Palakkad
                  </span>
                </a>
              </ScrollReveal>

              {/* Best Wishes from family */}
              <ScrollReveal delay={0.5} y={14} className="mt-7 max-w-md">
                <p className="font-serif text-sm italic tracking-[0.03em] text-[#5A6B52] sm:text-base">
                  {card.bestWishes}
                </p>
              </ScrollReveal>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
