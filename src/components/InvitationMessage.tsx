import React, { useState } from 'react';
import { FAMILY_MESSAGE_BG_IMAGE_PATH, CEREMONY_COPY } from '../data/ceremonyData';
import { GoldenBrushFlourish, LeafFlourish, LotusDivider } from './Ornaments';
import { Reveal } from './Reveal';

export const InvitationMessage: React.FC = () => {
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY.familyMessage;
  const contact = CEREMONY_COPY.footer;

  return (
    <section
      id="family-message"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-b border-[#D98D1E]/25"
    >
      {/* Full-bleed 9:16 Rice Ceremony Invitation Background */}
      {!bgError ? (
        <img
          src={FAMILY_MESSAGE_BG_IMAGE_PATH}
          alt=""
          aria-hidden="true"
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

      {/* Consistent vertical gap & styling matching SaveTheDateSection */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center gap-[clamp(9px,1.6cqh,15px)] px-[13cqw] pt-[17.5cqh] pb-[20.5cqh] text-center">
          {/* Heading */}
          <Reveal delay={0.06} className="flex flex-col items-center gap-[clamp(2px,0.35cqh,4px)]">
            <p className="text-[clamp(10.5px,2.75cqw,12.5px)] font-semibold tracking-wider text-[#9E7124] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="text-[clamp(1.22rem,5.1cqw,1.52rem)] font-bold text-[#8E1A22] leading-tight">
              {copy.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(74px,22cqw,104px)] h-auto mt-[0.15cqh]" />
            <p className="text-[clamp(10.5px,2.75cqw,12.5px)] font-semibold text-[#A47A33] leading-snug">
              {copy.lead}
            </p>
          </Reveal>

          {/* Quote Card matching SaveTheDateSection ivory & fine gold aesthetic */}
          <Reveal
            delay={0.14}
            className="relative w-full rounded-2xl bg-[#FFFCF4]/82 backdrop-blur-[1px] border border-[#D99B38]/65 ring-1 ring-inset ring-[#F3D38D]/50 px-[3.6cqw] py-[1.7cqh] text-center shadow-[0_6px_22px_rgba(168,106,20,0.08)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[5px] rounded-[12px] border border-[#E6B85C]/45"
            />

            <div className="relative z-10 flex flex-col items-center gap-[clamp(6px,1cqh,10px)]">
              <div className="inline-flex items-center justify-center gap-1.5">
                <LeafFlourish className="w-[clamp(13px,3.6cqw,17px)] h-auto shrink-0" />
                <p className="text-[clamp(10px,2.65cqw,12px)] font-bold tracking-wider text-[#9E7124]">
                  {copy.cardKicker}
                </p>
                <LeafFlourish flip className="w-[clamp(13px,3.6cqw,17px)] h-auto shrink-0" />
              </div>

              <h3 className="font-serif text-[clamp(0.98rem,4cqw,1.18rem)] font-bold text-[#8E1A22] leading-snug">
                {copy.cardTitle}
              </h3>

              <div className="h-[1px] w-[18cqw] bg-gradient-to-r from-transparent via-[#D99B38]/70 to-transparent" />

              <blockquote className="text-[clamp(10.5px,2.75cqw,12.5px)] italic text-[#543220] leading-[1.6]">
                {copy.quote}
              </blockquote>

              <div className="flex flex-col items-center gap-0.5 pt-[0.2cqh]">
                <p className="text-[clamp(10px,2.65cqw,12px)] font-medium text-[#9E7124]">
                  {copy.signatureLabel}
                </p>
                <p className="text-[clamp(10.5px,2.8cqw,12.5px)] font-bold text-[#8E1A22]">
                  {copy.signature}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Residence Block */}
          <Reveal delay={0.22} className="w-full text-center flex flex-col items-center">
            <LotusDivider className="w-full max-w-[52cqw]" />
            <p className="mt-[clamp(10px,1.8cqh,16px)] text-[clamp(10px,2.65cqw,12px)] font-bold tracking-[0.12em] text-[#9E7124]">
              {copy.residenceLabel}
            </p>
            <p className="mt-[clamp(3px,0.5cqh,6px)] text-[clamp(10.5px,2.75cqw,12.5px)] font-medium text-[#5C3A1E] leading-snug">
              {copy.residenceAddress}
            </p>
            <a
              href={contact.contactOneHref}
              className="mt-[clamp(3px,0.5cqh,6px)] font-serif italic text-[clamp(11px,2.9cqw,13px)] font-medium text-[#9E7124] hover:text-[#8E1A22] transition-colors"
            >
              Mob: 7550915428
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
