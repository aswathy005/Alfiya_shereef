import { useCallback, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Expand } from 'lucide-react';
import { BotanicalDivider } from './Botanicals';
import { OptimizedImage } from './OptimizedImage';
import { Lightbox } from './Lightbox';
import { PhotoReveal, ScrollReveal } from './ScrollReveal';
import { WEDDING_DATA } from '../data/weddingData';

export function GallerySection() {
  const photos = WEDDING_DATA.photos.gallery;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const secondPlateY = useTransform(scrollYProgress, [0, 1], [32, -24]);

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % photos.length
    );
  }, [photos.length]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-white px-5 py-20 sm:px-8 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Editorial Heading */}
        <div className="mx-auto mb-12 max-w-xl text-center sm:mb-16">
          <ScrollReveal delay={0.05} y={16}>
            <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#5E6D50]">
              Moments Captured
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.14} y={20}>
            <h2 className="font-serif mt-3 text-4xl font-light tracking-[0.04em] text-[#2A3324] sm:text-5xl">
              Alfiya &amp; Shereef
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2} y={12} className="my-5 sm:my-6">
            <BotanicalDivider />
          </ScrollReveal>
          <ScrollReveal delay={0.26} y={16}>
            <p className="font-serif text-base italic text-[#5A5F53] sm:text-lg">
              Tap any photograph to view in full screen
            </p>
          </ScrollReveal>
        </div>

        {/* Curated 2-photo editorial diptych in matching arch silhouettes */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:gap-16">
          {photos.map((photo, index) => {
            const isSecond = index === 1;
            const outerShape = 'rounded-t-[999px] rounded-b-[20px]';
            const innerShape = 'rounded-t-[999px] rounded-b-[14px]';

            return (
              <motion.figure
                key={photo.id}
                style={isSecond ? { y: secondPlateY } : undefined}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative mx-auto w-full max-w-[400px] ${
                  isSecond ? 'sm:mt-12' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Open photograph ${index + 1}: ${photo.alt}`}
                  className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50]"
                >
                  {/* Offset champagne hairline arch frame */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-2.5 -right-2.5 bottom-9 left-2.5 border border-[#B6955A]/45 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${outerShape}`}
                  />
                  <div
                    className={`relative overflow-hidden border border-[#B6955A]/30 bg-[#FFFDF8] p-2.5 shadow-[0_20px_55px_rgba(42,51,36,0.09)] transition-all duration-500 group-hover:border-[#B6955A]/75 group-hover:shadow-[0_26px_65px_rgba(42,51,36,0.15)] sm:p-3.5 ${outerShape}`}
                  >
                    <PhotoReveal delay={index * 0.14}>
                      <div
                        className={`relative aspect-[2/3] w-full overflow-hidden ${innerShape}`}
                      >
                        <OptimizedImage
                          webp={photo.webp}
                          jpg={photo.jpg}
                          alt={photo.alt}
                          className="h-full w-full"
                          imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        {/* Subtle hover veil */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[#1D2419]/0 transition-colors duration-500 group-hover:bg-[#1D2419]/15"
                        />
                        {/* Discreet expand indicator */}
                        <span
                          aria-hidden="true"
                          className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF7F0]/45 bg-[#2A3324]/65 text-[#FAF7F0] opacity-90 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2A3324]/85 sm:opacity-0 sm:group-hover:opacity-100"
                        >
                          <Expand className="h-4 w-4 stroke-[1.6]" />
                        </span>
                      </div>
                    </PhotoReveal>
                  </div>

                  {/* Minimal gallery plate footer */}
                  <figcaption className="mt-4 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#5E6D50]">
                    <span className="h-[1px] w-8 bg-[#B6955A]/45" />
                    <span>Plate {photo.caption}</span>
                    <span className="h-[1px] w-8 bg-[#B6955A]/45" />
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      <Lightbox
        photos={photos}
        currentIndex={selectedIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
