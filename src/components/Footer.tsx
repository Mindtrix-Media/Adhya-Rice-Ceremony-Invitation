import React, { useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { FOOTER_BG_IMAGE_PATH, CEREMONY_COPY } from '../data/ceremonyData';
import { Watermark } from './Watermark';
import { Reveal } from './Reveal';

export const Footer: React.FC = () => {
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY.footer;
  const heroCopy = CEREMONY_COPY.hero;

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-t border-[#D98D1E]/25 text-center">
      {/* Full-bleed 9:16 Rice Ceremony Closing Family Illustration */}
      {!bgError ? (
        <img
          src={FOOTER_BG_IMAGE_PATH}
          alt="Illustrated Bengali Rice Ceremony closing artwork showing parents and baby with kalash, payesh bowl, and brass diya"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 parchment-sheet ceremonial-dotted-frame z-0"
        />
      )}

      {/* Footer-appropriate closing copy in HeroSection open typography — shifted upward with even gap */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center gap-[clamp(10px,1.7cqh,15px)] text-center px-[14cqw] pt-[14.5cqh] pb-[37.5cqh]">
          {/* Closing Gratitude Line */}
          <Reveal delay={0.08}>
            <p className="text-[clamp(11.5px,min(3cqw,1.58cqh),13.5px)] font-medium text-[#9E7124] leading-snug">
              আপনাদের উপস্থিতি ও আশীর্বাদ
              <br />
              একান্তভাবে কাম্য
            </p>
          </Reveal>

          {/* Baby Name & Occasion Centerpiece */}
          <Reveal delay={0.16} className="flex flex-col items-center gap-[clamp(2px,0.4cqh,4px)]">
            <h2 className="font-bold text-[#8E1A22] leading-[1.08] tracking-tight whitespace-nowrap text-[clamp(2.1rem,min(10.5cqw,5.5cqh),2.85rem)]">
              {heroCopy.childName}
            </h2>
            <p className="text-[clamp(12px,min(3.15cqw,1.65cqh),14.5px)] font-semibold tracking-[0.04em] text-[#9E7124]">
              {heroCopy.title}
            </p>
          </Reveal>

          {/* Closing Sign-off, Host & Contact */}
          <Reveal delay={0.24} className="flex flex-col items-center gap-[clamp(6px,1cqh,10px)]">
            <p className="text-[clamp(11.5px,min(3cqw,1.58cqh),13.5px)] font-medium text-[#A47A33] leading-snug">
              {copy.blessing}
            </p>
            <div className="inline-flex items-start gap-1.5 text-[clamp(12px,min(3.2cqw,1.68cqh),14.5px)] font-bold text-[#9E7124] leading-snug">
              <span className="shrink-0">বিনীত -</span>
              <div className="flex flex-col items-start gap-[clamp(1px,0.25cqh,3px)] text-left">
                <span>শ্রীযুক্ত কালীশরন দাস</span>
                <span>{copy.fatherLine}</span>
                <span>{copy.motherLine}</span>
              </div>
            </div>
            <a
              href={copy.contactOneHref}
              className="font-serif italic text-[clamp(12px,min(3.15cqw,1.65cqh),14px)] font-medium text-[#9E7124] hover:text-[#8E1A22] transition-colors"
            >
              {copy.contactOneLabel}
            </a>
          </Reveal>

          {/* Kept Back to Top Pill Button */}
          <Reveal delay={0.3}>
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#8E1A22] hover:bg-[#73141B] text-[#FFFBF2] border border-[#E5A93B]/80 px-[clamp(16px,4.6cqw,24px)] py-[clamp(6px,0.9cqh,8px)] text-[clamp(10.5px,2.8cqw,12.5px)] font-semibold tracking-wide shadow-sm transition-colors cursor-pointer"
            >
              <ChevronUp className="w-[clamp(11px,3cqw,13.5px)] h-[clamp(11px,3cqw,13.5px)] text-[#F7CE78]" aria-hidden="true" />
              <span>{copy.backToTop}</span>
            </button>
          </Reveal>

          {/* Kept Watermark */}
          <Reveal delay={0.36} className="w-full">
            <Watermark className="mt-1 pt-2" />
          </Reveal>
        </div>
      </div>
    </footer>
  );
};
