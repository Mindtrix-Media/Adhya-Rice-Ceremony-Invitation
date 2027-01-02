import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { IntroVideo } from './components/IntroVideo';
import { BackgroundMusic } from './components/BackgroundMusic';
import { Hero } from './components/Hero';
import { SaveTheDate } from './components/SaveTheDate';
// import { Gallery } from './components/Gallery';
import { InvitationMessage } from './components/InvitationMessage';
import { FamilyAndSchedule } from './components/FamilyAndSchedule';
import { Venue } from './components/Venue';
import { Footer } from './components/Footer';
import { Reveal } from './components/Reveal';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (showIntro) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
    {showIntro && <IntroVideo onComplete={() => setShowIntro(false)} />}
    <BackgroundMusic active={!showIntro} />

    {/* Full-viewport warm terracotta-marigold backdrop fixed on tablet & desktop */}
    <div className="min-h-[100dvh] w-full flex justify-center relative">
      <div
        aria-hidden="true"
        className="hidden sm:block fixed inset-0 pointer-events-none -z-10 desktop-ceremonial-backdrop"
      />
      {/* Subtle full-height gold margin accents visible on wide desktop screens */}
      <div
        aria-hidden="true"
        className="hidden lg:block fixed inset-y-0 left-6 w-16 pointer-events-none border-l border-[#F0B543]/22"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block fixed inset-y-0 right-6 w-16 pointer-events-none border-r border-[#F0B543]/22"
      />

      {/* Centered Mobile-Priority Portrait Column sized to fit 9:16 cards cleanly edge-to-edge height-wise (overflow-x-clip preserves position: sticky) */}
      <div className="relative w-full max-w-[min(450px,56.25dvh)] min-h-[100dvh] parchment-canvas text-[#3B2114] flex flex-col sm:border-x sm:border-[#F0B543]/55 sm:shadow-[0_0_80px_rgba(32,12,4,0.68)] overflow-x-clip">
        <main className="relative flex-1">
          {/* PART 1: STICKY FULL EDGE-TO-EDGE HEIGHT & WIDTH HERO */}
          <Hero />

          {/* SLIDING OVERLAY SHEET: Scrolls up smoothly OVER the pinned full-screen hero */}
          <div className="relative z-20 parchment-canvas rounded-t-2xl overflow-hidden border-t border-[#D98D1E]/70 will-change-transform">
            {/* PART 2: SAVE THE DATE — CALENDAR & COUNTDOWN */}
            <Reveal><SaveTheDate /></Reveal>

            {/* PART 3: GALLERY CAROUSEL (commented off) */}
            {/* <Reveal><Gallery /></Reveal> */}

            {/* PART 4: INVITATION MESSAGE */}
            <Reveal><InvitationMessage /></Reveal>

            {/* PART 5: FAMILY & EVENT SCHEDULE */}
            <Reveal><FamilyAndSchedule /></Reveal>

            {/* PART 6: VENUE & CONTACT */}
            <Reveal><Venue /></Reveal>

            {/* PART 7: FOOTER */}
            <Reveal><Footer /></Reveal>
          </div>
        </main>
      </div>
    </div>
    </MotionConfig>
  );
}
