import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import tphLogo from '../assets/tph-logo.png';
import { HERO_BG_IMAGE_PATH, CEREMONY_COPY } from '../data/ceremonyData';
import { Reveal } from './Reveal';

export const Hero: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);
  const copy = CEREMONY_COPY.hero;
  const contact = CEREMONY_COPY.footer;

  return (
    <section
      id="invitation"
      className="sticky top-0 z-10 h-[100dvh] w-full overflow-hidden bg-[#FFF8EB]"
    >
      <div className="relative h-full w-full [container-type:size]">
        {/* Full-bleed Rice Ceremony hero background illustration */}
        {!heroImgError ? (
          <img
            src={HERO_BG_IMAGE_PATH}
            alt="Bengali rice ceremony invitation background featuring marigold garlands, banana leaves, brass lamps, lotus, and parents feeding first rice to baby"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom z-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 parchment-sheet ceremonial-dotted-frame z-0"
          />
        )}

        {/* Open editorial invitation typography floating directly on the ivory arch */}
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-between text-center px-[15cqw] pt-[21cqh] pb-[39cqh]">
          {/* Studio Branding Lockup */}
          <Reveal immediate delay={0.08}>
            <a
              href="https://thephotographerhouse.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-2 hover:opacity-80 transition-opacity"
            >
              <img
                src={tphLogo}
                alt="The Photographer House"
                decoding="async"
                className="h-[clamp(13px,3.3cqw,17px)] w-auto object-contain shrink-0"
              />
              <span aria-hidden="true" className="h-2.5 w-[1px] bg-[#8E1A22]/35" />
              <span className="font-serif text-[clamp(9px,min(2.45cqw,1.28cqh),11px)] font-semibold tracking-[0.16em] text-[#9E7124] whitespace-nowrap">
                THE PHOTOGRAPHER HOUSE
              </span>
            </a>
          </Reveal>

          {/* Soft Gold Opening Invitation Line */}
          <Reveal immediate delay={0.16}>
            <p className="text-[clamp(12.5px,min(3.3cqw,1.72cqh),15px)] font-medium leading-[1.5] text-[#9E7124]">
              মহাশয়/মহাশয়া,
              <br />
              সপরিবারে সাদর আমন্ত্রণ
            </p>
          </Reveal>

          {/* Classic Wine-Maroon Main Display Title */}
          <Reveal immediate delay={0.24} className="flex flex-col items-center">
            <h1 className="font-bold text-[#8E1A22] leading-[1.15] tracking-tight whitespace-nowrap text-[clamp(1.75rem,min(8.6cqw,4.5cqh),2.35rem)]">
              শুভ অন্নপ্রাশন
            </h1>
          </Reveal>

          {/* Connector & Child Name Centerpiece (verbatim from card) */}
          <Reveal immediate delay={0.32} className="flex flex-col items-center gap-[clamp(3px,0.55cqh,6px)]">
            <p className="text-[clamp(13px,min(3.4cqw,1.78cqh),15.5px)] font-semibold text-[#9E7124] leading-snug">
              আমিঃ
            </p>
            <p className="font-bold text-[#8E1A22] leading-[1.08] tracking-tight whitespace-nowrap text-[clamp(2.25rem,min(11.5cqw,6cqh),3.1rem)]">
              ‘আধ্যা’
            </p>
          </Reveal>

          {/* Date | Time, Venue & Mobile */}
          <Reveal immediate delay={0.42} className="flex flex-col items-center gap-[clamp(4px,0.75cqh,8px)]">
            <p className="text-[clamp(13px,min(3.4cqw,1.78cqh),15.5px)] font-bold text-[#9E7124] leading-snug">
              ২৭শে মাঘ ১৪৩৩ সাল
              <br />
              <span className="text-[clamp(11.5px,min(3cqw,1.58cqh),13.5px)] font-semibold">
                (Thursday, 11th February 2027) · মধ্যাহ্নে
              </span>
            </p>
            <p className="text-[clamp(12px,min(3.2cqw,1.68cqh),14.5px)] font-medium text-[#A47A33] leading-[1.42]">
              স্থানঃ শিবম ম্যারেজ হল,
              <br />
              রবীন্দ্র নগর, দুর্গাপুর–১২
            </p>
            <a
              href={contact.contactOneHref}
              className="font-serif italic text-[clamp(12px,min(3.2cqw,1.68cqh),14.5px)] font-medium text-[#9E7124] hover:text-[#8E1A22] transition-colors"
            >
              Mob: 7550915428
            </a>
          </Reveal>
        </div>

        {/* Subtle Bottom Scroll Cue */}
        <motion.a
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: [0, 4, 0] }}
          transition={{
            opacity: { duration: 1.1, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] },
            y: { duration: 1.8, delay: 0.6, repeat: Infinity, ease: 'easeInOut' },
          }}
          href="#save-the-date"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('save-the-date')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          aria-label="Scroll to calendar and countdown"
          className="absolute bottom-[clamp(10px,1.9cqh,16px)] left-1/2 -translate-x-1/2 z-20 inline-flex flex-row items-center gap-1 whitespace-nowrap px-3.5 py-1 rounded-full bg-[#FFFBF2]/85 backdrop-blur-sm border border-[#D98D1E]/70 text-[clamp(8.5px,2.1cqw,10.5px)] font-bold tracking-[0.18em] text-[#8E1A22] shadow-sm hover:bg-[#FFFBF2] transition-colors"
        >
          <ChevronDown className="w-3.5 h-3.5 text-[#8E1A22]" />
          <span>SCROLL</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#8E1A22]" />
        </motion.a>
      </div>
    </section>
  );
};
