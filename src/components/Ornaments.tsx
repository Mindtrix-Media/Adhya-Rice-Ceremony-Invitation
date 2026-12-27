import React from 'react';

/**
 * Curved golden calligraphic brush underline beneath section headings.
 */
export const GoldenBrushFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 16C78 4.5 182 4.5 244 16"
      stroke="url(#goldBrushGrad)"
      strokeWidth="3.6"
      strokeLinecap="round"
    />
    <path
      d="M66 19C108 12.5 152 12.5 194 19"
      stroke="#C48A26"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.7"
    />
    <defs>
      <linearGradient id="goldBrushGrad" x1="16" y1="12" x2="244" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C48A26" stopOpacity="0.15" />
        <stop offset="0.25" stopColor="#D89E30" />
        <stop offset="0.5" stopColor="#B87A18" />
        <stop offset="0.75" stopColor="#D89E30" />
        <stop offset="1" stopColor="#C48A26" stopOpacity="0.15" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Delicate hairline golden rule interrupted by a pure SVG lotus motif.
 */
export const LotusDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-2 w-full ${className}`} aria-hidden="true">
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D98D1E]/75 to-[#D98D1E]" />
    <svg
      viewBox="0 0 40 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[clamp(14px,2.4cqh,20px)] w-auto shrink-0"
    >
      <path d="M20 2C23.5 7 23.5 12 20 17C16.5 12 16.5 7 20 2Z" fill="#D98D1E" />
      <path d="M20 17C14 14 9 10 8 5C13 6 17 11 20 17Z" fill="#E8AC42" />
      <path d="M20 17C26 14 31 10 32 5C27 6 23 11 20 17Z" fill="#E8AC42" />
      <path d="M16 17C10 17 5 15 3 11C8 11 12 13 16 17Z" fill="#4D7E2B" opacity="0.88" />
      <path d="M24 17C30 17 35 15 37 11C32 11 28 13 24 17Z" fill="#4D7E2B" opacity="0.88" />
      <circle cx="20" cy="11" r="1.4" fill="#B52B1E" />
    </svg>
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D98D1E]/75 to-[#D98D1E]" />
  </div>
);

/**
 * Golden botanical sprig flanking ceremonial labels.
 */
export const LeafFlourish: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 54 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${flip ? '-scale-x-100' : ''} ${className}`}
  >
    <path d="M50 16C37 16 23 16 8 16" stroke="#C48A26" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M42 16C39 10 34 6 27 5.5C30 11 35 15 42 16Z" fill="#C9902A" opacity="0.92" />
    <path d="M42 16C39 22 34 26 27 26.5C30 21 35 17 42 16Z" fill="#C9902A" opacity="0.92" />
    <path d="M31 16C28 11 23 8 17 8C20 12.5 25 15.5 31 16Z" fill="#D8A23C" />
    <path d="M31 16C28 21 23 24 17 24C20 19.5 25 16.5 31 16Z" fill="#D8A23C" />
    <path d="M19 16C15 13 10 12.2 5 16C10 19.8 15 19 19 16Z" fill="#C48A26" />
  </svg>
);

/**
 * Fallback illustrated route map for Shibam Marriage Hall, Rabindra Nagar, Durgapur–12.
 */
export const VenueMapIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 540 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Illustrated route map to Shibam Marriage Hall in Rabindra Nagar, Durgapur-12"
    className={`w-full h-auto ${className}`}
  >
    <rect width="540" height="360" rx="8" fill="#F8E9D0" />
    <rect x="10" y="10" width="520" height="340" rx="4" stroke="#8E1A22" strokeWidth="1.2" strokeOpacity="0.4" />
    <path
      d="M286 18C276 92 296 154 274 230C262 270 250 308 242 342"
      stroke="#C48A26"
      strokeWidth="6"
      strokeOpacity="0.3"
    />
    <path
      d="M286 18C276 92 296 154 274 230C262 270 250 308 242 342"
      stroke="#B37517"
      strokeWidth="2"
    />
    <path d="M90 162C160 162 224 164 282 158" stroke="#8E1A22" strokeWidth="2.2" strokeDasharray="4 4" />
    <g transform="translate(284, 154)">
      <circle cx="0" cy="0" r="22" fill="#8E1A22" fillOpacity="0.12" />
      <circle cx="0" cy="0" r="13" fill="#8E1A22" fillOpacity="0.2" />
      <path
        d="M0 -28C-10 -28 -17 -20.5 -17 -11C-17 1 0 14 0 14C0 14 17 1 17 -11C17 -20.5 10 -28 0 -28Z"
        fill="#8E1A22"
        stroke="#FBF1DF"
        strokeWidth="2"
      />
      <circle cx="0" cy="-12" r="5" fill="#FBF1DF" />
    </g>
    <rect x="174" y="74" width="220" height="46" rx="5" fill="#FBF1DF" stroke="#8E1A22" strokeWidth="1.2" />
    <text x="284" y="94" textAnchor="middle" fill="#8E1A22" fontSize="12.5" fontWeight="700">
      Shibam Marriage Hall
    </text>
    <text x="284" y="111" textAnchor="middle" fill="#6C3F32" fontSize="10.5">
      Rabindra Nagar, Durgapur–12
    </text>
  </svg>
);
