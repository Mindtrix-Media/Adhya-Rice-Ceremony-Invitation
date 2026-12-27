import React, { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  downloadCeremonyIcs,
  ORNATE_PARCHMENT_BG_PATH,
  CEREMONY_COPY,
  CEREMONY_DATE_ISO,
} from '../data/ceremonyData';

interface CountdownTimerState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

function getUpcomingCeremonyTargetMs(nowMs: number): number {
  const configuredTarget = new Date(CEREMONY_DATE_ISO).getTime();
  if (configuredTarget > nowMs) return configuredTarget;

  const year = new Date(nowMs).getFullYear();
  const thisYearTarget = new Date(`${year}-02-11T12:00:00+05:30`).getTime();
  if (thisYearTarget > nowMs) return thisYearTarget;

  return new Date(`${year + 1}-02-11T12:00:00+05:30`).getTime();
}

function computeCountdown(): CountdownTimerState {
  const now = Date.now();
  const target = getUpcomingCeremonyTargetMs(now);
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

// February 2027 starts on Monday (1 leading blank cell before Feb 1) and has 28 days
const FEB_2027_CELLS: Array<number | null> = [
  null,
  ...Array.from({ length: 28 }, (_, i) => i + 1),
];
const MAIN_CEREMONY_DAY = 11;

export const SaveTheDate: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownTimerState>(() => computeCountdown());
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY.saveTheDate;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const timerUnits = [
    { label: copy.daysLabel, value: padTwo(countdown.days) },
    { label: copy.hoursLabel, value: padTwo(countdown.hours) },
    { label: copy.minutesLabel, value: padTwo(countdown.minutes) },
    { label: copy.secondsLabel, value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="save-the-date"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-b border-[#D98D1E]/25"
    >
      {/* Full-bleed 9:16 Rice Ceremony Date Background */}
      {!bgError ? (
        <img
          src={ORNATE_PARCHMENT_BG_PATH}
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

      {/* Open editorial layout matching HeroSection — shifted upward with even gaps */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center gap-[clamp(9px,1.6cqh,15px)] text-center px-[12cqw] pt-[18.5cqh] pb-[30.5cqh]">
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

          {/* Calendar Card styled to match date.png warm ivory & fine gold aesthetic */}
          <Reveal
            delay={0.14}
            className="relative w-[86%] rounded-2xl bg-[#FFFCF4]/82 backdrop-blur-[1px] border border-[#D99B38]/65 ring-1 ring-inset ring-[#F3D38D]/50 px-[3cqw] py-[1.35cqh] shadow-[0_6px_22px_rgba(168,106,20,0.08)] flex flex-col items-center"
          >
            {/* Delicate inner hairline gold frame echoing date.png border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[5px] rounded-[12px] border border-[#E6B85C]/45"
            />

            <div className="relative z-10 w-full px-0.5 flex flex-col items-center">
              <div className="flex flex-col items-center pb-[0.5cqh]">
                <h3 className="font-serif italic text-[clamp(0.98rem,4cqw,1.18rem)] font-semibold text-[#8E1A22] leading-none">
                  {copy.monthTitle}
                </h3>
                <p className="mt-[0.25cqh] text-[clamp(10px,2.65cqw,12px)] font-medium text-[#9E7124] leading-none">
                  {copy.bengaliMonth}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D99B38]/60 to-transparent"
              />

              {/* Weekday Row */}
              <div className="w-full mt-[0.55cqh] rounded-lg bg-[#F5D07E]/24 py-[0.4cqh] grid grid-cols-7 gap-x-0.5 text-center">
                {copy.weekdays.map((day, idx) => (
                  <span
                    key={day}
                    className={`text-[clamp(9.5px,2.55cqw,11.5px)] font-bold leading-none whitespace-nowrap ${
                      idx === 4 ? 'text-[#8E1A22]' : 'text-[#9E7124]'
                    }`}
                  >
                    {day}
                  </span>
                ))}
              </div>

              {/* 5x7 Dates Grid (Feb 2027, 11th Thu highlighted) */}
              <div
                role="grid"
                aria-label={copy.monthTitle}
                className="w-full mt-[0.5cqh] grid grid-cols-7 gap-x-0.5 gap-y-[0.22cqh] text-center"
              >
                {FEB_2027_CELLS.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} role="gridcell" className="h-[clamp(21px,2.75cqh,25px)]" />;
                  }
                  const isCelebrationDay = day === MAIN_CEREMONY_DAY;

                  return (
                    <div
                      key={day}
                      role="gridcell"
                      aria-selected={isCelebrationDay}
                      className="h-[clamp(21px,2.75cqh,25px)] flex items-center justify-center"
                    >
                      {isCelebrationDay ? (
                        <span className="inline-flex items-center justify-center w-[clamp(21px,5.3cqw,25px)] h-[clamp(21px,5.3cqw,25px)] rounded-full bg-[#8E1A22] border border-[#E5A93B] text-[#FFFBF2] text-[clamp(10.5px,2.8cqw,12.5px)] font-bold leading-none tabular-nums">
                          {day}
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-[clamp(21px,5.3cqw,25px)] h-[clamp(21px,5.3cqw,25px)] text-[clamp(10.5px,2.8cqw,12.5px)] font-semibold text-[#5C3A1E] leading-none tabular-nums">
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Open Live Countdown */}
          <Reveal delay={0.22} className="w-[86%] flex flex-col items-center gap-[0.45cqh]">
            <p className="font-serif italic text-[clamp(10.5px,2.75cqw,12.5px)] font-semibold text-[#9E7124]">
              {copy.countdownHeadingUpcoming}
            </p>
            <dl
              aria-live="off"
              className="w-full py-[0.75cqh] grid grid-cols-4 items-center divide-x divide-[#D98D1E]/35 border-y border-[#D98D1E]/45"
            >
              {timerUnits.map((unit) => (
                <div key={unit.label} className="flex flex-col items-center px-0.5">
                  <dd className="font-serif text-[clamp(1.1rem,4.7cqw,1.42rem)] font-bold text-[#8E1A22] leading-none tabular-nums">
                    {unit.value}
                  </dd>
                  <dt className="mt-[0.3cqh] text-[clamp(9.5px,2.4cqw,11px)] font-medium tracking-[0.08em] uppercase text-[#9E7124]">
                    {unit.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Minimal Add to Calendar Pill matching Hero scroll pill */}
          <Reveal delay={0.28}>
            <button
              type="button"
              onClick={downloadCeremonyIcs}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#8E1A22] hover:bg-[#73141B] text-[#FFFBF2] border border-[#E5A93B]/80 px-[clamp(16px,4.6cqw,24px)] py-[clamp(6px,0.9cqh,8px)] text-[clamp(10.5px,2.8cqw,12.5px)] font-semibold tracking-wide shadow-sm transition-colors cursor-pointer"
            >
              <Calendar className="w-[clamp(11px,3cqw,13.5px)] h-[clamp(11px,3cqw,13.5px)] text-[#F7CE78]" aria-hidden="true" />
              <span>{copy.addToCalendar}</span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
