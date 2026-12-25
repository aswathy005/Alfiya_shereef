import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import {
  CouplePhoto,
  PHOTO_CHAPTERS,
  PhotoChapter,
  WEDDING_DATA,
} from '../data/weddingData';
import { ArabesqueDivider } from './IslamicMotifs';
import { Lightbox } from './Lightbox';
import { OptimizedImage } from './OptimizedImage';
import { ScrollReveal } from './ScrollReveal';

function PhotoCard({
  photo,
  onSelect,
  index,
  arch = false,
  wide = false,
}: {
  photo: CouplePhoto;
  onSelect: () => void;
  index: number;
  arch?: boolean;
  wide?: boolean;
}) {
  const frameClass = arch ? 'arch-clip' : 'rounded-[12px]';
  const aspectClass = wide
    ? 'aspect-[3/2] lg:h-full lg:aspect-auto'
    : 'aspect-[2/3]';

  return (
    <motion.figure
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.04, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative flex min-w-0 flex-col ${
        wide ? 'col-span-2 h-full' : 'col-span-1'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Open photograph ${photo.caption}: ${photo.label}`}
        className={`relative flex w-full min-w-0 flex-1 cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] ${
          wide ? 'h-full' : ''
        }`}
      >
        <div
          className={`relative w-full overflow-hidden border border-[#C5A467]/38 bg-[#FFFDF9] p-1.5 shadow-[0_16px_42px_rgba(19,32,24,0.08)] transition-all duration-500 group-hover:border-[#C5A467]/85 group-hover:shadow-[0_22px_54px_rgba(19,32,24,0.14)] sm:p-2.5 ${frameClass} ${
            wide ? 'flex flex-1 flex-col' : ''
          }`}
        >
          <div
            className={`relative w-full overflow-hidden bg-[#EDE4D3] ${frameClass} ${aspectClass} ${
              wide ? 'lg:flex-1' : ''
            }`}
          >
            <OptimizedImage
              webp={photo.webp}
              jpg={photo.jpg}
              alt={photo.alt}
              className="h-full w-full"
              imgClassName={`h-full w-full object-cover ${photo.objectPos} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
            />

            {/* Subtle dark hover veil */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#101B14]/0 transition-colors duration-500 group-hover:bg-[#101B14]/18"
            />

            {/* Corner expand cue */}
            <span
              aria-hidden="true"
              className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#E2CE9F]/55 bg-[#101B14]/72 text-[#FAF6EE] opacity-85 backdrop-blur-xs transition-all duration-300 group-hover:scale-105 group-hover:bg-[#101B14]/92 sm:right-3.5 sm:bottom-3.5 sm:h-9 sm:w-9 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Expand className="h-3.5 w-3.5 stroke-[1.6] sm:h-4 sm:w-4" />
            </span>
          </div>
        </div>

        {/* Clean editorial caption */}
        <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 text-[10px] sm:mt-3 sm:text-[11px]">
          <span className="font-serif truncate text-sm italic text-[#1A241D] sm:text-base">
            {photo.label}
          </span>
          <span className="font-display shrink-0 tracking-[0.2em] text-[#9E7C41]">
            {photo.caption}
          </span>
        </figcaption>
      </button>
    </motion.figure>
  );
}

export function GallerySection() {
  const allPhotos = WEDDING_DATA.photos.gallery;
  const [activeChapter, setActiveChapter] = useState<'all' | PhotoChapter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeChapter === 'all') return allPhotos;
    return allPhotos.filter((p) => p.chapter === activeChapter);
  }, [activeChapter, allPhotos]);

  const chapterCounts = useMemo(() => {
    return {
      all: allPhotos.length,
      'first-look': allPhotos.filter((p) => p.chapter === 'first-look').length,
      pines: allPhotos.filter((p) => p.chapter === 'pines').length,
      sea: allPhotos.filter((p) => p.chapter === 'sea').length,
    };
  }, [allPhotos]);

  // Split out the final twin "By the Sea" pair when showing All Moments so the 3-col grid stays 100% balanced
  const mainGridPhotos =
    activeChapter === 'all' ? visiblePhotos.slice(0, 11) : visiblePhotos;
  const seaFinalePhotos =
    activeChapter === 'all' ? visiblePhotos.slice(11) : [];

  const openPhoto = useCallback(
    (photoId: string) => {
      const idx = visiblePhotos.findIndex((p) => p.id === photoId);
      setSelectedIndex(idx >= 0 ? idx : 0);
    },
    [visiblePhotos]
  );

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const handleChapterChange = (next: 'all' | PhotoChapter) => {
    setActiveChapter(next);
    setSelectedIndex(null);
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F4EDE0] px-4 py-20 sm:px-8 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Editorial Heading */}
        <div className="mx-auto mb-10 max-w-xl text-center sm:mb-12">
          <ScrollReveal delay={0.04} y={14}>
            <p className="font-display text-[10px] tracking-[0.38em] text-[#9E7C41] uppercase sm:text-[11px]">
              Our Story in Frames
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.12} y={18}>
            <h2 className="font-serif mt-3 text-4xl font-light tracking-[0.03em] text-[#132018] sm:text-5xl">
              Moments Together
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.18} y={10} className="my-5">
            <ArabesqueDivider />
          </ScrollReveal>
          <ScrollReveal delay={0.24} y={14}>
            <p className="font-serif text-base italic text-[#5A6B52] sm:text-lg">
              {allPhotos.length} curated portraits · Tap any frame to view full screen
            </p>
          </ScrollReveal>
        </div>

        {/* Chapter Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter gallery by story chapter"
          className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:mb-14 sm:gap-3"
        >
          {PHOTO_CHAPTERS.map((chapter) => {
            const isActive = activeChapter === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleChapterChange(chapter.id)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors sm:px-5 sm:py-2.5 sm:text-[11px] ${
                  isActive
                    ? 'text-[#FAF6EE]'
                    : 'border border-[#C5A467]/45 bg-[#FFFDF9]/80 text-[#435046] hover:border-[#C5A467] hover:text-[#132018]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-gallery-chapter"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#132018] shadow-[0_8px_20px_rgba(19,32,24,0.2)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{chapter.label}</span>
                  <span
                    className={
                      isActive ? 'text-[#E2CE9F]' : 'text-[#9E7C41]/85'
                    }
                  >
                    ({chapterCounts[chapter.id]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Editorial Photo Grid */}
        <motion.div
          layout
          className={
            activeChapter === 'sea'
              ? 'mx-auto grid max-w-3xl grid-cols-2 items-stretch gap-4 sm:gap-10 lg:gap-12'
              : 'grid grid-cols-2 items-stretch gap-3.5 sm:gap-6 lg:grid-cols-3 lg:gap-8'
          }
        >
          <AnimatePresence mode="popLayout">
            {mainGridPhotos.map((photo, index) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                index={index}
                wide={photo.orientation === 'landscape'}
                arch={activeChapter === 'sea'}
                onSelect={() => openPhoto(photo.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dedicated Twin-Arch "By the Sea" Finale Pair in All Moments view */}
        {seaFinalePhotos.length > 0 && (
          <div className="mt-14 border-t border-[#C5A467]/30 pt-12 sm:mt-20 sm:pt-16">
            <div className="mb-8 text-center">
              <p className="font-display text-[10px] tracking-[0.34em] text-[#9E7C41] uppercase">
                Final Chapter · By the Sea
              </p>
            </div>
            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:gap-10 lg:gap-12">
              {seaFinalePhotos.map((photo, index) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  arch
                  onSelect={() => openPhoto(photo.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <Lightbox
        photos={visiblePhotos}
        currentIndex={selectedIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectIndex={setSelectedIndex}
      />
    </section>
  );
}
