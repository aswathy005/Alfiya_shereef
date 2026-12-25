import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CouplePhoto } from '../data/weddingData';

interface LightboxProps {
  photos: CouplePhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex?: (index: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onPrev,
  onNext,
  onSelectIndex,
}: LightboxProps) {
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex h-[100dvh] flex-col items-center justify-between overflow-hidden bg-[#0B120E]/95 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Couple Photo Gallery Lightbox"
        >
          {/* Top Bar */}
          <div className="z-20 flex w-full max-w-5xl shrink-0 items-center justify-between">
            <div className="font-display text-xs tracking-[0.26em] text-[#E2CE9F]">
              {String(currentIndex! + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo lightbox"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C5A467]/50 bg-[#132018]/85 text-[#FAF6EE] transition-colors hover:border-[#E2CE9F] hover:bg-[#1D3024] sm:h-11 sm:w-11"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center px-11 py-2 sm:px-16 sm:py-3">
            {/* Previous button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-0 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C5A467]/40 bg-[#132018]/82 text-[#FAF6EE] transition-colors hover:border-[#E2CE9F] hover:bg-[#1D3024] sm:left-4 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex min-h-0 max-h-full w-full max-w-4xl flex-col items-center justify-center gap-2.5"
            >
              <picture className="flex min-h-0 max-h-full max-w-full items-center justify-center">
                {activePhoto.webp && (
                  <source srcSet={activePhoto.webp} type="image/webp" />
                )}
                <img
                  src={activePhoto.jpg}
                  alt={activePhoto.alt}
                  className="block max-h-[60dvh] w-auto max-w-full rounded-[6px] border border-[#C5A467]/35 object-contain shadow-[0_32px_90px_rgba(0,0,0,0.72)] sm:max-h-[66dvh]"
                />
              </picture>
              <div className="shrink-0 text-center">
                <p className="font-serif text-base italic tracking-[0.04em] text-[#FAF6EE]">
                  {activePhoto.label}
                </p>
                <p className="font-display text-[9px] tracking-[0.28em] text-[#C5A467] uppercase">
                  {activePhoto.chapterTitle}
                </p>
              </div>
            </motion.div>

            {/* Next button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next photograph"
              className="absolute right-0 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C5A467]/40 bg-[#132018]/82 text-[#FAF6EE] transition-colors hover:border-[#E2CE9F] hover:bg-[#1D3024] sm:right-4 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Thumbnail Filmstrip Navigation */}
          {photos.length > 1 && onSelectIndex && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="z-20 flex max-w-full shrink-0 items-center gap-2 overflow-x-auto px-2 py-1.5"
            >
              {photos.map((photo, idx) => {
                const selected = idx === currentIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    aria-label={`View photo ${idx + 1}: ${photo.label}`}
                    className={`relative h-12 w-10 shrink-0 cursor-pointer overflow-hidden rounded-[4px] border transition-all sm:h-14 sm:w-11 ${
                      selected
                        ? 'scale-105 border-[#E2CE9F] ring-1 ring-[#E2CE9F]/70'
                        : 'border-[#C5A467]/25 opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={photo.jpg}
                      alt=""
                      className={`block h-full w-full object-cover ${
                        photo.orientation === 'landscape'
                          ? photo.objectPos
                          : 'object-top'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
