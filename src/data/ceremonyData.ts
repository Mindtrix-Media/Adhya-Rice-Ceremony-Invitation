export type CeremonyTabId = 'schedule' | 'family';

export interface CeremonyDetailRow {
  id: string;
  label: string;
  value: string;
}

import heroBgImage from '../assets/background-images/hero.webp';
import ornateParchmentBg from '../assets/background-images/date.webp';
import familyMessageBgImage from '../assets/background-images/invitation.webp';
import eventsBgImage from '../assets/background-images/event-details.webp';
import venueBgImage from '../assets/background-images/venue.webp';
import footerBgImage from '../assets/background-images/footer.webp';

export const HERO_BG_IMAGE_PATH = heroBgImage;
export const ORNATE_PARCHMENT_BG_PATH = ornateParchmentBg;
export const GALLERY_BG_IMAGE_PATH = '';
export const FAMILY_MESSAGE_BG_IMAGE_PATH = familyMessageBgImage;
export const EVENTS_BG_IMAGE_PATH = eventsBgImage;
export const VENUE_BG_IMAGE_PATH = venueBgImage;
export const FOOTER_BG_IMAGE_PATH = footerBgImage;

// Thursday, 11th February 2027 (27th Magh 1433) — Noon
export const CEREMONY_DATE_ISO = '2027-02-11T12:00:00+05:30';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Shibam+Marriage+Hall+Rabindra+Nagar+Durgapur+12+West+Bengal';

export const FAMILY_MEMBERS: CeremonyDetailRow[] = [
  { id: 'father', label: 'পিতা', value: 'শ্রী অনীক দাস' },
  { id: 'mother', label: 'মাতা', value: 'শ্রীমতী পূজা চক্রবর্তী (দাস)' },
  { id: 'paternal-grandfather', label: 'দাদু', value: 'শ্রী কালীশরন দাস' },
  { id: 'paternal-grandmother', label: 'ঠাকুমা', value: 'প্রয়াত শ্রীমতী চায়না দাস' },
  { id: 'maternal-grandfather', label: 'দাদু', value: 'শ্রী শান্তনু চক্রবর্তী' },
  { id: 'maternal-grandmother', label: 'দিদা', value: 'শ্রীমতী শর্মিষ্ঠা চক্রবর্তী' },
];

export const SCHEDULE_DETAILS: CeremonyDetailRow[] = [
  { id: 'bengali-date', label: 'বাংলা তারিখ', value: '২৭শে মাঘ ১৪৩৩ সাল' },
  { id: 'english-date', label: 'ইংরেজি তারিখ', value: 'Thursday, 11th February 2027' },
  { id: 'time', label: 'সময়', value: 'মধ্যাহ্নে (দুপুর ১২:০০ টা থেকে)' },
  { id: 'venue', label: 'স্থান', value: 'শিবম ম্যারেজ হল, রবীন্দ্র নগর, দুর্গাপুর–১২' },
];

export const CEREMONY_COPY = {
  utility: {
    saveDate: 'Add to Calendar',
  },
  hero: {
    introLabel: 'আমিঃ',
    childName: '‘আধ্যা’',
    title: 'শুভ অন্নপ্রাশন',
    ceremonyBadge: '‘আধ্যা’র অন্নপ্রাশন',
    bengaliDate: '২৭শে মাঘ ১৪৩৩',
    englishDate: '11 Feb 2027 · Thu',
    timeLine1: 'মধ্যাহ্নে',
    timeLine2: '12:00 PM',
    venueLine1: 'শিবম ম্যারেজ হল',
    venueLine2: 'রবীন্দ্র নগর, দুর্গাপুর–১২',
    closingBlessing: 'সপরিবারে উপস্থিত থাকিয়া আশীর্বাদ করিবেন।',
  },
  saveTheDate: {
    kicker: '২৭শে মাঘ ১৪৩৩ সাল',
    heading: 'শুভ অন্নপ্রাশনের দিন',
    lead: 'Thursday, 11th February 2027 · মধ্যাহ্নে',
    monthTitle: 'February 2027',
    bengaliMonth: 'মাঘ, ১৪৩৩',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    countdownHeadingUpcoming: 'শুভ লগ্নের অপেক্ষা',
    countdownHeadingPast: 'শুভ অন্নপ্রাশনের পর থেকে',
    daysLabel: 'Days',
    hoursLabel: 'Hours',
    minutesLabel: 'Mins',
    secondsLabel: 'Secs',
    addToCalendar: 'Add to Calendar',
  },
  gallery: {
    kicker: 'শুভ স্মৃতির ঝলক · ‘আধ্যা’',
    heading: 'আদরের কিছু মুহূর্ত',
    lead: '‘আধ্যা’র প্রথম অন্নপ্রাশনের আনন্দের মুহূর্ত।',
    slides: [
      { id: 'baby-portrait', title: '‘আধ্যা’', subtitle: '২৭শে মাঘ ১৪৩৩ · দুর্গাপুর' },
      { id: 'mukhe-bhat', title: 'শুভ অন্নপ্রাশন', subtitle: '11 Feb 2027 · মধ্যাহ্নে' },
      { id: 'priti-bhoj', title: 'প্রীতিভোজ', subtitle: 'শিবম ম্যারেজ হল, দুর্গাপুর–১২' },
      { id: 'ashirbad', title: 'আশীর্বাদ', subtitle: 'সপরিবারে আমন্ত্রণ' },
    ],
  },
  familyMessage: {
    kicker: 'নিমন্ত্রণ পত্র',
    heading: 'সাদর আমন্ত্রণ',
    lead: 'মহাশয়/মহাশয়া,',
    cardKicker: 'আমন্ত্রণ বার্তা',
    cardTitle: '‘আধ্যা’র শুভ অন্নপ্রাশন',
    quote:
      'আগামী ২৭শে মাঘ ১৪৩৩ সাল (Thursday, 11th February 2027) আমার দিদিভাই ‘আধ্যার’ শুভ অন্নপ্রাশন অনুষ্ঠান অনুষ্ঠিত হইবে। এতদুপলক্ষ্যে আপনি/আপনারা সপরিবারে উপস্থিত থাকিয়া প্রীতিভোজে যোগদান করিয়া এবং আমার দিদিভাইকে আশীর্বাদ করিয়া বাধিত করিবেন।',
    signatureLabel: 'বিনীত-',
    signature: 'শ্রীযুক্ত কালীশরন দাস',
    residenceLabel: 'নিবাস',
    residenceAddress: 'ফ্ল্যাট নংঃ ২৯/৬ এ তপোবন সিটি, বামুনআড়া, দুর্গাপুর–১২',
  },
  events: {
    kicker: '২৭শে মাঘ ১৪৩৩ · 11th February 2027',
    heading: 'অনুষ্ঠান সূচী ও পরিবার',
    lead: 'বৃহস্পতিবার মধ্যাহ্নে · দুর্গাপুর–১২',
    scheduleTab: 'অনুষ্ঠান সূচী',
    familyTab: 'পরিবার পরিচিতি',
  },
  venue: {
    kicker: 'রবীন্দ্র নগর, দুর্গাপুর–১২',
    heading: 'স্থান ও যোগাযোগ',
    lead: 'অনুষ্ঠানস্থল ও নিবাসের ঠিকানা',
    badgeLabel: 'অনুষ্ঠানস্থল',
    hallName: 'শিবম ম্যারেজ হল',
    addressFull: 'রবীন্দ্র নগর, দুর্গাপুর–১২',
    residenceTitle: 'নিবাসঃ',
    residenceFull: 'ফ্ল্যাট নংঃ ২৯/৬ এ তপোবন সিটি, বামুনআড়া, দুর্গাপুর–১২',
    openMaps: 'Open in Google Maps',
  },
  footer: {
    contactKicker: 'যোগাযোগ',
    contactOneLabel: 'Mob: 7550915428',
    contactOneHref: 'tel:+917550915428',
    blessing: 'পত্রদ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
    hostLine: 'বিনীত - শ্রীযুক্ত কালীশরন দাস',
    fatherLine: 'শ্রী অনীক দাস',
    motherLine: 'শ্রীমতী পূজা চক্রবর্তী (দাস)',
    residenceShort: 'ফ্ল্যাট নংঃ ২৯/৬ এ তপোবন সিটি, বামুনআড়া, দুর্গাপুর–১২',
    backToTop: 'Back to Top',
  },
} as const;

export function downloadCeremonyIcs(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Adhya Rice Ceremony//Shubho Annaprashan//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:adhya-annaprashan-2027@invitation',
    'DTSTAMP:20261228T000000Z',
    'DTSTART:20270211T063000Z',
    'DTEND:20270211T103000Z',
    'SUMMARY:Shubho Annaprashan — Adhya (আধ্যা)',
    'DESCRIPTION:27th Magh 1433 (Thursday, 11th February 2027, Midday). Host: Shri Kalisharan Das. Contact: 7550915428. Residence: Flat No. 29/6 A Tapoban City, Bamunara, Durgapur-12.',
    'LOCATION:Shibam Marriage Hall, Rabindra Nagar, Durgapur-12, West Bengal',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Adhya-Shubho-Annaprashan-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
