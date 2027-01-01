import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import introVideo from '../assets/intro.mp4';

interface IntroVideoProps {
  onComplete: () => void;
}

type IntroPhase = 'idle' | 'playing' | 'dissolving';

export const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phase, setPhase] = useState<IntroPhase>('idle');

  useEffect(() => {
    const preventScroll = (e: Event) => e.preventDefault();
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    return () => {
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
    };
  }, []);

  const handleStart = () => {
    if (phase !== 'idle') return;
    const video = videoRef.current;
    if (!video) return;

    setPhase('playing');
    video.preload = 'auto';
    video.muted = false;
    video.volume = 1;
    video.currentTime = 0;

    video.play().catch(() => {
      // Fallback: if playback is blocked or fails, dissolve directly to hero
      setPhase('dissolving');
    });
  };

  const handleEnded = () => {
    setPhase('dissolving');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (phase === 'idle' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      handleStart();
    }
  };

  return (
    <motion.div
      role={phase === 'idle' ? 'button' : undefined}
      tabIndex={phase === 'idle' ? 0 : undefined}
      aria-label={phase === 'idle' ? 'Click to open invitation' : undefined}
      onClick={handleStart}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'dissolving' ? 0 : 1 }}
      transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
      onAnimationComplete={() => {
        if (phase === 'dissolving') {
          onComplete();
        }
      }}
      className={`fixed inset-y-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-[min(450px,56.25dvh)] h-[100dvh] [container-type:size] bg-[#FFF8EB] overflow-hidden select-none sm:border-x sm:border-[#F0B543]/55 sm:shadow-[0_0_80px_rgba(32,12,4,0.68)] ${
        phase === 'idle' ? 'cursor-pointer' : phase === 'dissolving' ? 'pointer-events-none' : ''
      }`}
    >
      <video
        ref={videoRef}
        src={`${introVideo}#t=0.001`}
        preload="metadata"
        playsInline
        onEnded={handleEnded}
        onError={handleEnded}
        className="w-full h-full object-cover"
      />

      <AnimatePresence>
        {phase === 'idle' && (
          <motion.div
            key="click-to-open"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0 flex flex-col items-center justify-end pb-[24dvh] bg-gradient-to-t from-[#240C06]/55 via-transparent to-transparent"
          >
            <motion.span
              animate={{ opacity: [0.9, 1, 0.9], scale: [0.98, 1.02, 0.98] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#8E1A22] hover:bg-[#73141B] text-[#FFFBF2] border border-[#E5A93B]/80 px-[clamp(16px,4.6cqw,24px)] py-[clamp(6px,0.9cqh,8px)] text-[clamp(10.5px,2.8cqw,12.5px)] font-semibold uppercase tracking-wide shadow-sm transition-colors whitespace-nowrap"
            >
              Click to Open
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
