import React from 'react';

export default function AureliaCrest({ className = 'w-24 h-24', theme = 'light' }) {
  const stroke = theme === 'light' ? '#9e7b3b' : '#c9a96e';
  const accent = theme === 'light' ? '#161618' : '#f6f4ef';

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Aurelia Private Estates Crest"
    >
      <circle cx="80" cy="80" r="72" stroke={stroke} strokeWidth="1.25" strokeOpacity="0.65" />
      <circle cx="80" cy="80" r="64" stroke={stroke} strokeWidth="0.75" strokeDasharray="3 4" strokeOpacity="0.55" />
      {/* Architectural Arch & Pillars */}
      <path
        d="M48 112V68C48 50.3269 62.3269 36 80 36C97.6731 36 112 50.3269 112 68V112"
        stroke={stroke}
        strokeWidth="1.75"
      />
      <path
        d="M60 112V71C60 59.9543 68.9543 51 80 51C91.0457 51 100 59.9543 100 71V112"
        stroke={accent}
        strokeWidth="1.25"
        strokeOpacity="0.7"
      />
      {/* Monogram A */}
      <path
        d="M66 106L80 68L94 106M71 94H89"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="40" y1="112" x2="120" y2="112" stroke={stroke} strokeWidth="1.5" />
      <circle cx="80" cy="24" r="2.5" fill={stroke} />
    </svg>
  );
}
