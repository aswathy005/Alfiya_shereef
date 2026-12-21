import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { BotanicalCornerSprig, BotanicalDivider } from './Botanicals';
import { ScrollReveal } from './ScrollReveal';
import { WEDDING_DATA } from '../data/weddingData';

export function InvitationCardSection() {
  const card = WEDDING_DATA.invitationCard;

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-3xl">
        {/* Physical-style luxury invitation card */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-[#FFFDF8] px-6 py-14 shadow-[0_24px_70px_rgba(42,51,36,0.08)] sm:px-14 sm:py-20"
        >
          {/* Double thin border inspired by the supplied card */}
          <div className="pointer-events-none absolute inset-3 border border-[#B6955A]/45 sm:inset-5" />
          <div className="pointer-events-none absolute inset-[18px] border border-[#8A9679]/30 sm:inset-[28px]" />

          {/* Botanical corner sprigs matching top-right & bottom-left of the card */}
          <BotanicalCornerSprig
            className="pointer-events-none absolute top-2 right-2 h-24 w-24 text-[#5E6D50] sm:top-3 sm:right-3 sm:h-32 sm:w-32"
            delay={0.2}
          />
          <BotanicalCornerSprig
            className="pointer-events-none absolute bottom-2 left-2 h-24 w-24 text-[#5E6D50] sm:bottom-3 sm:left-3 sm:h-32 sm:w-32"
            mirrored
            delay={0.35}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Arabic Salam */}
            <ScrollReveal delay={0.05} y={18}>
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-2xl leading-relaxed text-[#3A4532] sm:text-3xl"
              >
                {card.arabicGreeting}
              </p>
            </ScrollReveal>

            {/* Bismillah translation */}
            <ScrollReveal delay={0.14} y={18}>
              <p className="font-serif mt-3 max-w-md text-base italic leading-relaxed text-[#5E6D50] sm:text-lg">
                &ldquo;{card.bismillahTranslation}&rdquo;
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2} y={12} className="my-6 sm:my-7">
              <BotanicalDivider />
            </ScrollReveal>

            {/* Bride's parents & address */}
            <ScrollReveal delay={0.24} y={20} className="space-y-1.5 text-[#262A22]">
              <p className="font-serif text-xl font-medium tracking-[0.02em] sm:text-2xl">
                {card.hosts}
              </p>
              <p className="font-serif text-base text-[#5A5F53] sm:text-lg">
                {card.hostsAddress}
              </p>
              <p className="pt-0.5 text-xs tracking-[0.14em] text-[#5E6D50] sm:text-sm">
                <a
                  href={`tel:${card.hostsPhone}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2A3324]"
                >
                  <Phone className="h-3.5 w-3.5 stroke-[1.5]" />
                  <span>Ph: {card.hostsPhone}</span>
                </a>
              </p>
            </ScrollReveal>

            {/* Cordial invitation wording */}
            <ScrollReveal delay={0.3} y={20}>
              <p className="font-serif mt-7 max-w-lg text-base italic leading-relaxed text-[#474D41] sm:mt-8 sm:text-xl">
                {card.inviteLine}
              </p>
            </ScrollReveal>

            {/* Couple names */}
            <ScrollReveal delay={0.36} y={24} className="my-7 flex flex-col items-center sm:my-9">
              <h2 className="font-serif text-4xl font-normal tracking-[0.12em] text-[#2A3324] sm:text-6xl">
                {card.brideName}
              </h2>
              <span className="font-script my-2 text-3xl text-[#B6955A] sm:my-2.5 sm:text-4xl">
                {card.connector}
              </span>
              <h2 className="font-serif text-4xl font-normal tracking-[0.12em] text-[#2A3324] sm:text-6xl">
                {card.groomName}
              </h2>
            </ScrollReveal>

            {/* Groom's parents & address */}
            <ScrollReveal delay={0.42} y={20} className="space-y-1.5 text-[#262A22]">
              <p className="font-serif text-lg font-medium tracking-[0.02em] sm:text-xl">
                {card.groomParents}
              </p>
              <p className="font-serif text-base text-[#5A5F53] sm:text-lg">
                {card.groomAddress}
              </p>
            </ScrollReveal>

            {/* Hairline footer with Best Wishes from the supplied card */}
            <ScrollReveal
              delay={0.48}
              y={16}
              className="mt-9 w-full max-w-md border-t border-dashed border-[#B6955A]/45 pt-5"
            >
              <p className="font-serif text-sm italic tracking-[0.03em] text-[#5E6D50] sm:text-base">
                {card.bestWishes}
              </p>
            </ScrollReveal>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
