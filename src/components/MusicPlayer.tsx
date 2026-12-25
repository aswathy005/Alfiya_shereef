import { AnimatePresence, motion } from 'framer-motion';
import { Music, RotateCcw } from 'lucide-react';

interface MusicPlayerProps {
  visible: boolean;
  isPlaying: boolean;
  isFinished: boolean;
  progress: number; // 0 to 1
  onToggle: () => void;
  onReplay: () => void;
}

const RING_SIZE = 48;
const RING_STROKE = 2;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function MusicPlayer({
  visible,
  isPlaying,
  isFinished,
  progress,
  onToggle,
  onReplay,
}: MusicPlayerProps) {
  if (!visible) return null;

  const clampedProgress = Math.max(0, Math.min(1, progress));
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - clampedProgress);

  return (
    <div className="fixed right-4 bottom-5 z-40 sm:right-7 sm:bottom-7">
      <AnimatePresence mode="wait">
        {isFinished ? (
          <motion.button
            key="replay-pill"
            type="button"
            onClick={onReplay}
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Replay wedding song"
            title="Replay song"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E2CE9F]/80 bg-[#101B14]/94 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#E2CE9F] shadow-[0_12px_32px_rgba(14,23,18,0.34)] backdrop-blur-md transition-colors hover:border-[#E2CE9F] hover:bg-[#1D3024] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467] sm:px-5 sm:py-3 sm:text-[11px]"
          >
            <RotateCcw className="h-3.5 w-3.5 stroke-[1.9]" />
            <span>Replay Song</span>
          </motion.button>
        ) : (
          <motion.button
            key="player-orb"
            type="button"
            onClick={onToggle}
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label={
              isPlaying ? 'Pause background music' : 'Play background music'
            }
            aria-pressed={isPlaying}
            title={isPlaying ? 'Pause song (40s)' : 'Play song (40s)'}
            className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#C5A467]/45 bg-[#101B14]/92 text-[#E2CE9F] shadow-[0_10px_28px_rgba(14,23,18,0.3)] backdrop-blur-md transition-colors hover:border-[#E2CE9F]/80 hover:bg-[#1D3024] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467]"
          >
            {/* Circular 35-second playback progress ring */}
            <svg
              width={RING_SIZE}
              height={RING_SIZE}
              viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -rotate-90"
            >
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                fill="none"
                stroke="#C5A467"
                strokeOpacity="0.22"
                strokeWidth={RING_STROKE}
              />
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                fill="none"
                stroke="#E2CE9F"
                strokeWidth={RING_STROKE}
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 140ms linear' }}
              />
            </svg>

            {isPlaying ? (
              <motion.span
                animate={{ scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 flex items-center justify-center"
              >
                <Music className="h-[18px] w-[18px] stroke-[1.7] text-[#E2CE9F]" />
              </motion.span>
            ) : (
              <span className="relative z-10 flex items-center justify-center">
                <Music className="h-[18px] w-[18px] stroke-[1.6] text-[#E2CE9F]/70" />
                <span
                  aria-hidden="true"
                  className="absolute h-[1.5px] w-5 -rotate-45 rounded-full bg-[#E2CE9F]/85"
                />
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
