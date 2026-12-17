import React from 'react';

interface JokerCardFrontSvgProps {
  className?: string;
}

export const JokerCardFrontSvg: React.FC<JokerCardFrontSvgProps> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 260 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cardGold" x1="20" y1="20" x2="240" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5D061" />
          <stop offset="50%" stopColor="#D4A437" />
          <stop offset="100%" stopColor="#9A6F18" />
        </linearGradient>
        <linearGradient id="cardCrimson" x1="130" y1="60" x2="130" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
        <radialGradient id="cardAura" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#D4A437" stopOpacity="0.18" />
          <stop offset="65%" stopColor="#E11D48" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#090B10" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient glow */}
      <rect x="0" y="0" width="260" height="360" rx="22" fill="url(#cardAura)" />

      {/* Outer ornate frame */}
      <rect x="12" y="12" width="236" height="336" rx="16" stroke="url(#cardGold)" strokeWidth="1.5" strokeOpacity="0.55" />
      <rect x="19" y="19" width="222" height="322" rx="12" stroke="url(#cardGold)" strokeWidth="0.75" strokeOpacity="0.3" strokeDasharray="4 4" />

      {/* Corner diamonds */}
      <path d="M28 36 L34 28 L40 36 L34 44 Z" fill="url(#cardGold)" fillOpacity="0.85" />
      <path d="M220 36 L226 28 L232 36 L226 44 Z" fill="url(#cardGold)" fillOpacity="0.85" />
      <path d="M28 324 L34 316 L40 324 L34 332 Z" fill="url(#cardGold)" fillOpacity="0.85" />
      <path d="M220 324 L226 316 L232 324 L226 332 Z" fill="url(#cardGold)" fillOpacity="0.85" />

      {/* Sacred geometric halo behind mask */}
      <circle cx="130" cy="175" r="78" stroke="url(#cardGold)" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="130" cy="175" r="64" stroke="url(#cardCrimson)" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="6 4" />
      <path d="M130 84 L142 104 L130 112 L118 104 Z" fill="url(#cardGold)" fillOpacity="0.75" />

      {/* Joker Crown / 3-Pronged Jester Hat Silhouette */}
      <path
        d="M78 142 C72 108, 48 92, 46 112 C44 128, 66 135, 78 142 Z"
        fill="url(#cardCrimson)"
        stroke="url(#cardGold)"
        strokeWidth="1.4"
      />
      <path
        d="M182 142 C188 108, 212 92, 214 112 C216 128, 194 135, 182 142 Z"
        fill="url(#cardCrimson)"
        stroke="url(#cardGold)"
        strokeWidth="1.4"
      />
      <path
        d="M78 142 C92 102, 114 86, 130 74 C146 86, 168 102, 182 142 C158 134, 102 134, 78 142 Z"
        fill="#161925"
        stroke="url(#cardGold)"
        strokeWidth="1.6"
      />

      {/* Jester bells */}
      <circle cx="46" cy="109" r="5" fill="url(#cardGold)" />
      <circle cx="214" cy="109" r="5" fill="url(#cardGold)" />
      <circle cx="130" cy="70" r="6" fill="url(#cardGold)" />

      {/* Mysterious Masquerade / Joker Mask */}
      <path
        d="M66 164 C66 144, 102 138, 130 148 C158 138, 194 144, 194 164 C194 196, 166 226, 130 236 C94 226, 66 196, 66 164 Z"
        fill="#11141F"
        stroke="url(#cardGold)"
        strokeWidth="2"
      />

      {/* Inner mask filigree */}
      <path
        d="M75 166 C78 152, 105 147, 130 156 C155 147, 182 152, 185 166"
        stroke="url(#cardGold)"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />

      {/* Mask Eyes (Sharp, enigmatic) */}
      <path
        d="M84 172 C92 161, 110 162, 118 174 C109 183, 92 182, 84 172 Z"
        fill="url(#cardGold)"
      />
      <path
        d="M176 172 C168 161, 150 162, 142 174 C151 183, 168 182, 176 172 Z"
        fill="url(#cardGold)"
      />
      {/* Eye pupils */}
      <circle cx="101" cy="172" r="3.5" fill="#090B10" />
      <circle cx="159" cy="172" r="3.5" fill="#090B10" />

      {/* Nose bridge diamond */}
      <path d="M130 166 L136 181 L130 192 L124 181 Z" fill="url(#cardCrimson)" />

      {/* Enigmatic Joker Smile */}
      <path
        d="M98 202 C112 216, 148 216, 162 202 C148 210, 112 210, 98 202 Z"
        fill="url(#cardGold)"
      />

      {/* Lower Collar / Ruffles */}
      <path
        d="M84 246 L104 264 L130 248 L156 264 L176 246 L154 278 L130 264 L106 278 Z"
        fill="url(#cardCrimson)"
        fillOpacity="0.85"
        stroke="url(#cardGold)"
        strokeWidth="1.2"
      />

      {/* Bottom symmetrical dagger/keyhole emblem */}
      <circle cx="130" cy="298" r="4" fill="url(#cardGold)" />
      <path d="M130 302 L134 316 L126 316 Z" fill="url(#cardGold)" />
    </svg>
  );
};

export const SpyEmblemSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <circle cx="48" cy="48" r="44" fill="#E11D48" fillOpacity="0.12" stroke="#FB7185" strokeWidth="1.5" strokeOpacity="0.5" />
    {/* Fedora Hat */}
    <path d="M22 42 C32 39, 64 39, 74 42 C66 45, 30 45, 22 42 Z" fill="#FDA4AF" />
    <path d="M31 40 L36 23 C42 26, 54 26, 60 23 L65 40 Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth="1.5" />
    {/* Spy Sunglasses / Mask */}
    <path d="M28 53 C32 48, 43 49, 45 55 C41 61, 31 61, 28 53 Z" fill="#090B10" stroke="#FDA4AF" strokeWidth="1.5" />
    <path d="M68 53 C64 48, 53 49, 51 55 C55 61, 65 61, 68 53 Z" fill="#090B10" stroke="#FDA4AF" strokeWidth="1.5" />
    <path d="M45 53 H51" stroke="#FDA4AF" strokeWidth="1.5" />
    {/* Trench Collar */}
    <path d="M28 74 L41 63 L48 72 L55 63 L68 74" stroke="#FB7185" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CitizenEmblemSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <circle cx="48" cy="48" r="44" fill="#D4A437" fillOpacity="0.12" stroke="#F5D061" strokeWidth="1.5" strokeOpacity="0.45" />
    <path
      d="M48 22 L68 31 V47 C68 60, 59 70, 48 75 C37 70, 28 60, 28 47 V31 L48 22 Z"
      fill="#161925"
      stroke="#F5D061"
      strokeWidth="2"
    />
    <path d="M40 48 L46 54 L57 41" stroke="#F5D061" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
