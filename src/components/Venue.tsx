import React, { useState } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  GOOGLE_MAPS_URL,
  VENUE_BG_IMAGE_PATH,
  CEREMONY_COPY,
  SCHEDULE_DETAILS,
} from '../data/ceremonyData';
import { VenueMapIllustration } from './Ornaments';
import venueEntranceImg from '../assets/background-images/shibam-marriage-hall.jpg';

export const Venue: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY.venue;
  const eventsCopy = CEREMONY_COPY.events;
  const contact = CEREMONY_COPY.footer;

  return (
    <section
      id="venue"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-b border-[#D98D1E]/25"
    >
      {/* Full-bleed 9:16 Rice Ceremony Venue Background */}
      {!bgError ? (
        <img
          src={VENUE_BG_IMAGE_PATH}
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

      {/* Design language, sizes & alignment matched to EventsSection / SaveTheDateSection */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-start gap-[clamp(12px,2cqh,18px)] text-center px-[12cqw] pt-[20cqh] pb-[18cqh]">
          {/* Heading Block */}
          <Reveal delay={0.06} className="flex flex-col items-center gap-[clamp(2px,0.35cqh,4px)]">
            <p className="text-[clamp(10.5px,2.75cqw,12.5px)] font-semibold tracking-[0.04em] text-[#9E7124] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="text-[clamp(1.22rem,5.1cqw,1.52rem)] font-bold text-[#8E1A22] leading-tight">
              {copy.heading}
            </h2>
            <p className="text-[clamp(10.5px,2.75cqw,12.5px)] font-medium text-[#A47A33] leading-snug">
              {copy.lead}
            </p>
          </Reveal>

          {/* Venue Card matching ivory & fine gold aesthetic */}
          <Reveal
            delay={0.14}
            className="relative w-[86%] rounded-2xl bg-[#FFFCF4]/82 backdrop-blur-[1px] border border-[#D99B38]/65 ring-1 ring-inset ring-[#F3D38D]/50 px-[3.6cqw] py-[1.4cqh] shadow-[0_6px_22px_rgba(168,106,20,0.08)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[5px] rounded-[12px] border border-[#E6B85C]/45"
            />

            <div className="relative z-10 flex flex-col items-center gap-[clamp(6px,1cqh,10px)]">
              <figure className="w-full rounded-xl border border-[#D99B38]/70 bg-[#FFFDF8] p-[0.6cqw]">
                <div className="rounded-lg overflow-hidden bg-[#F5E6CB]">
                  {!imgError ? (
                    <img
                      src={venueEntranceImg}
                      alt="শিবম ম্যারেজ হল, রবীন্দ্র নগর, দুর্গাপুর–১২"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-[13.5cqh] object-cover object-center"
                    />
                  ) : (
                    <VenueMapIllustration />
                  )}
                </div>
              </figure>

              <div className="flex flex-col items-center gap-[0.2cqh]">
                <p className="text-[clamp(10px,2.6cqw,12px)] font-bold tracking-[0.12em] text-[#9E7124]">
                  {copy.badgeLabel}
                </p>
                <h3 className="font-serif text-[clamp(0.98rem,4cqw,1.18rem)] font-bold text-[#8E1A22] leading-snug">
                  {copy.hallName}
                </h3>
                <p className="inline-flex items-start justify-center gap-1 text-[clamp(10.5px,2.75cqw,12.5px)] font-medium text-[#5C3A1E] leading-snug">
                  <MapPin
                    className="w-[clamp(11px,2.9cqw,13px)] h-[clamp(11px,2.9cqw,13px)] text-[#8E1A22] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{copy.addressFull}</span>
                </p>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#8E1A22] hover:bg-[#73141B] text-[#FFFBF2] border border-[#E5A93B]/80 px-[clamp(14px,4cqw,20px)] py-[clamp(5px,0.8cqh,7px)] text-[clamp(10px,2.6cqw,12px)] font-semibold tracking-wide shadow-sm transition-colors whitespace-nowrap"
              >
                <ExternalLink
                  className="w-[clamp(10.5px,2.8cqw,12.5px)] h-[clamp(10.5px,2.8cqw,12.5px)] text-[#F7CE78] shrink-0"
                  aria-hidden="true"
                />
                <span>{copy.openMaps}</span>
              </a>
            </div>
          </Reveal>

          {/* Schedule Details (অনুষ্ঠান সূচী) — open layout matching section design, excluding duplicate venue */}
          <Reveal delay={0.2} className="w-[86%] flex flex-col items-center gap-[clamp(5px,0.8cqh,8px)]">
            <p className="text-[clamp(10px,2.6cqw,12px)] font-bold tracking-[0.12em] text-[#9E7124]">
              {eventsCopy.scheduleTab}
            </p>
            <div
              aria-hidden="true"
              className="h-[1px] w-[28cqw] bg-gradient-to-r from-transparent via-[#D99B38]/65 to-transparent"
            />
            <div className="flex flex-col items-center gap-[clamp(2.5px,0.45cqh,5px)]">
              {SCHEDULE_DETAILS.filter((row) => row.id !== 'venue').map((row) => (
                <p
                  key={row.id}
                  className="text-[clamp(10.5px,2.75cqw,12.5px)] font-medium text-[#5C3A1E] leading-snug"
                >
                  <span className="font-serif font-bold text-[#9E7124]">{row.label}:</span>{' '}
                  {row.value}
                </p>
              ))}
            </div>
            <a
              href={contact.contactOneHref}
              className="mt-[0.3cqh] inline-flex items-center gap-1.5 text-[clamp(11px,2.9cqw,13px)] font-bold text-[#8E1A22] hover:text-[#73141B] transition-colors underline decoration-[#D99B38]/75 underline-offset-3"
            >
              <Phone
                className="w-[clamp(11px,2.9cqw,13px)] h-[clamp(11px,2.9cqw,13px)] text-[#8E1A22] shrink-0"
                aria-hidden="true"
              />
              <span>{contact.contactOneLabel}</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
