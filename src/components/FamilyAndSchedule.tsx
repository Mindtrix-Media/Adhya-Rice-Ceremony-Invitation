import React, { useState } from 'react';
import { Reveal } from './Reveal';
import {
  EVENTS_BG_IMAGE_PATH,
  CEREMONY_COPY,
  CeremonyTabId,
  FAMILY_MEMBERS,
  SCHEDULE_DETAILS,
} from '../data/ceremonyData';

export const FamilyAndSchedule: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<CeremonyTabId>('family');
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY;

  const activeRows = selectedTab === 'family' ? FAMILY_MEMBERS : SCHEDULE_DETAILS;
  const activeHeading =
    selectedTab === 'family' ? copy.events.familyTab : copy.events.scheduleTab;

  return (
    <section
      id="events"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-b border-[#D98D1E]/25"
    >
      {/* Full-bleed 9:16 Rice Ceremony Schedule Background */}
      {!bgError ? (
        <img
          src={EVENTS_BG_IMAGE_PATH}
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

      {/* Design language & sizing matched directly to SaveTheDateSection */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-start gap-[clamp(16px,2.8cqh,24px)] text-center px-[12cqw] pt-[25cqh] pb-[22cqh]">
          {/* Heading Block */}
          <Reveal delay={0.06} className="flex flex-col items-center gap-[clamp(2px,0.35cqh,4px)]">
            <p className="text-[clamp(10.5px,2.75cqw,12.5px)] font-semibold tracking-[0.04em] text-[#9E7124] leading-tight">
              {copy.events.kicker}
            </p>
            <h2 className="text-[clamp(1.22rem,5.1cqw,1.52rem)] font-bold text-[#8E1A22] leading-tight">
              {copy.events.heading}
            </h2>
            <p className="text-[clamp(10.5px,2.75cqw,12.5px)] font-medium text-[#A47A33] leading-snug">
              {copy.events.lead}
            </p>
          </Reveal>

          {/* 2 Pill Tabs: Family | Schedule */}
          <Reveal delay={0.14} className="w-[86%]">
            <div
              role="tablist"
              aria-label={copy.events.heading}
              className="w-full grid grid-cols-2 gap-[2cqw]"
            >
              {(
                [
                  { id: 'family', label: copy.events.familyTab },
                  { id: 'schedule', label: copy.events.scheduleTab },
                ] as const
              ).map((tab) => {
                const isSelected = tab.id === selectedTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`rounded-full py-[clamp(6px,0.95cqh,9px)] px-2 text-center text-[clamp(10.5px,2.75cqw,12.5px)] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E1A22] ${isSelected
                      ? 'bg-[#8E1A22] text-[#FFFBF2] border border-[#E5A93B]/80 shadow-xs'
                      : 'bg-[#FFFCF4]/82 text-[#5C3A1E] border border-[#D99B38]/60 hover:border-[#8E1A22]/50'
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Details Card styled to match SaveTheDateSection ivory & fine gold frame */}
          <Reveal
            delay={0.2}
            className="relative w-[86%] rounded-2xl bg-[#FFFCF4]/82 backdrop-blur-[1px] border border-[#D99B38]/65 ring-1 ring-inset ring-[#F3D38D]/50 px-[3.6cqw] pt-[2.2cqh] pb-[1.45cqh] shadow-[0_6px_22px_rgba(168,106,20,0.08)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[5px] rounded-[12px] border border-[#E6B85C]/45"
            />

            <div
              id={`panel-${selectedTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${selectedTab}`}
              className="relative z-10 w-full px-0.5 flex flex-col items-center"
            >
              <h3 className="font-serif text-[clamp(0.98rem,4cqw,1.18rem)] font-semibold text-[#8E1A22] pb-[0.55cqh] leading-none">
                {activeHeading}
              </h3>

              <div
                aria-hidden="true"
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D99B38]/60 to-transparent"
              />

              <div className="w-full mt-[0.45cqh]">
                {activeRows.map((row, index) => (
                  <div key={row.id}>
                    <div className="py-[0.95cqh] flex items-center gap-[2cqw]">
                      <span className="w-[21cqw] shrink-0 text-right font-serif text-[clamp(10px,2.6cqw,12px)] font-bold text-[#9E7124]">
                        {row.label} :
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-[1.7cqh] w-[1px] bg-[#D99B38]/45 shrink-0"
                      />
                      <span className="flex-1 min-w-0 text-left text-[clamp(10.5px,2.75cqw,12.5px)] font-semibold text-[#5C3A1E] leading-snug">
                        {row.value}
                      </span>
                    </div>
                    {index < activeRows.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D99B38]/38 to-transparent"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
