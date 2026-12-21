import { motion } from 'framer-motion';
import { Music } from 'lucide-react';

interface MusicPlayerProps {
  visible: boolean;
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicPlayer({
  visible,
  isPlaying,
  onToggle,
}: MusicPlayerProps) {
  if (!visible) return null;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      aria-pressed={isPlaying}
      title={isPlaying ? 'Pause music' : 'Play romantic melody'}
      className="fixed right-4 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#B6955A]/60 bg-[#FFFDF8]/92 text-[#2A3324] shadow-[0_10px_28px_rgba(42,51,36,0.14)] backdrop-blur-md transition-colors hover:border-[#B6955A] hover:bg-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D50] sm:right-7 sm:bottom-7 sm:h-12 sm:w-12"
    >
      {isPlaying ? (
        <motion.span
          animate={{ scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center"
        >
          <Music className="h-[18px] w-[18px] stroke-[1.7] text-[#B6955A]" />
        </motion.span>
      ) : (
        <span className="relative flex items-center justify-center">
          <Music className="h-[18px] w-[18px] stroke-[1.6] text-[#5A5F53] opacity-75" />
          <span
            aria-hidden="true"
            className="absolute h-[1.5px] w-5 -rotate-45 rounded-full bg-[#5A5F53]"
          />
        </span>
      )}
    </motion.button>
  );
}
