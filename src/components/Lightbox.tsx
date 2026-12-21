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
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onPrev,
  onNext,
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
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141811]/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Couple Photo Gallery Lightbox"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo lightbox"
            className="absolute top-4 right-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D7C298]/40 bg-[#2A3324]/70 text-[#FAF7F0] transition-colors hover:border-[#D7C298] hover:bg-[#2A3324] sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>

          {/* Counter */}
          <div className="absolute top-6 left-6 z-20 text-xs font-medium tracking-[0.26em] text-[#D7C298]">
            {String(currentIndex! + 1).padStart(2, '0')} /{' '}
            {String(photos.length).padStart(2, '0')}
          </div>

          {/* Previous button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous photograph"
            className="absolute left-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D7C298]/35 bg-[#2A3324]/65 text-[#FAF7F0] transition-colors hover:border-[#D7C298] hover:bg-[#2A3324] sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
          </button>

          {/* Image container maintaining exact original portrait ratio */}
          <motion.div
            key={activePhoto.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[85vh] max-w-[90vw] items-center justify-center"
          >
            <picture className="block max-h-[85vh] overflow-hidden rounded-[2px] border border-[#D7C298]/25 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              <source srcSet={activePhoto.webp} type="image/webp" />
              <img
                src={activePhoto.jpg}
                alt={activePhoto.alt}
                className="max-h-[83vh] w-auto max-w-full object-contain"
              />
            </picture>
          </motion.div>

          {/* Next button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next photograph"
            className="absolute right-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D7C298]/35 bg-[#2A3324]/65 text-[#FAF7F0] transition-colors hover:border-[#D7C298] hover:bg-[#2A3324] sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5 stroke-[1.5]" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
