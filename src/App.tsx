import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { OpeningGate } from './components/OpeningGate';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { SacredVerseSection } from './components/SacredVerseSection';
import { InvitationCardSection } from './components/InvitationCardSection';
import { CountdownSection } from './components/CountdownSection';
import { NikahSection } from './components/NikahSection';
import { ReceptionSection } from './components/ReceptionSection';
import { GallerySection } from './components/GallerySection';
import { ClosingSection } from './components/ClosingSection';
import { MusicPlayer } from './components/MusicPlayer';

const TARGET_VOLUME = 0.55;

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeInAndPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFade();
    audio.volume = 0.02;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          let currentVol = 0.02;
          fadeTimerRef.current = window.setInterval(() => {
            currentVol = Math.min(TARGET_VOLUME, currentVol + 0.04);
            if (audioRef.current) {
              audioRef.current.volume = currentVol;
            }
            if (currentVol >= TARGET_VOLUME) {
              clearFade();
            }
          }, 110);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [clearFade]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      clearFade();
      audio.pause();
      setIsPlaying(false);
    } else {
      fadeInAndPlay();
    }
  }, [clearFade, fadeInAndPlay, isPlaying]);

  // Pause respectfully when switching tabs / leaving browser on mobile
  useEffect(() => {
    const handleVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.visibilityState === 'hidden') {
        wasPlayingBeforeHideRef.current = !audio.paused;
        if (!audio.paused) {
          clearFade();
          audio.pause();
          setIsPlaying(false);
        }
      } else if (
        document.visibilityState === 'visible' &&
        wasPlayingBeforeHideRef.current &&
        isOpened
      ) {
        wasPlayingBeforeHideRef.current = false;
        fadeInAndPlay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      clearFade();
    };
  }, [clearFade, fadeInAndPlay, isOpened]);

  // Lock background scroll while the opening invitation gate is visible
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    fadeInAndPlay();
  };

  const handleReplayInvitation = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIsOpened(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#262A22]">
        <audio
          ref={audioRef}
          src="/audio/wedding-melody.mp3"
          loop
          preload="auto"
          aria-hidden="true"
        />

        <AnimatePresence mode="wait">
          {!isOpened && <OpeningGate onOpen={handleOpenInvitation} />}
        </AnimatePresence>

        <TopNav visible={isOpened} />

        <main aria-hidden={!isOpened}>
          <HeroSection isReady={isOpened} />
          <SacredVerseSection />
          <InvitationCardSection />
          <CountdownSection />
          <NikahSection />
          <ReceptionSection />
          <GallerySection />
        </main>

        <ClosingSection onReplay={handleReplayInvitation} />

        <MusicPlayer
          visible={isOpened}
          isPlaying={isPlaying}
          onToggle={toggleMusic}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
