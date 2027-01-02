import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import bgMusic from '../assets/background-music.mp3';

interface BackgroundMusicProps {
  active: boolean;
}

export const BackgroundMusic: React.FC<BackgroundMusicProps> = ({ active }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !active) return;

    audio.volume = 0.1;
    audio.muted = isMuted;

    let cleanupListeners: (() => void) | undefined;

    if (!isMuted) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Retry on next user gesture if browser blocks playback
          const resumeOnGesture = () => {
            if (!audio.muted && audio.paused) {
              audio.play().catch(() => {});
            }
            window.removeEventListener('pointerdown', resumeOnGesture);
            window.removeEventListener('keydown', resumeOnGesture);
          };
          window.addEventListener('pointerdown', resumeOnGesture, { once: true });
          window.addEventListener('keydown', resumeOnGesture, { once: true });
          cleanupListeners = () => {
            window.removeEventListener('pointerdown', resumeOnGesture);
            window.removeEventListener('keydown', resumeOnGesture);
          };
        });
      }
    }

    return () => {
      cleanupListeners?.();
    };
  }, [active, isMuted]);

  const toggleMute = () => {
    const audio = audioRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (audio) {
      audio.muted = nextMuted;
      if (!nextMuted && audio.paused) {
        audio.play().catch(() => {});
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src={bgMusic} loop preload="none" />
      {active && (
        <div className="fixed inset-0 z-40 flex justify-center pointer-events-none">
          <div className="relative w-full max-w-[min(450px,56.25dvh)] h-full">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
              aria-pressed={!isMuted}
              title={isMuted ? 'Unmute music' : 'Mute music'}
              className="pointer-events-auto absolute bottom-[clamp(14px,2.5dvh,22px)] right-[clamp(12px,3vw,18px)] inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#8E1A22] hover:bg-[#73141B] text-[#F7CE78] border border-[#E5A93B]/80 shadow-[0_4px_16px_rgba(32,12,4,0.35)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93B]"
            >
              {isMuted ? (
                <VolumeX className="w-4.5 h-4.5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4.5 h-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
