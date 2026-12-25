import React from 'react';

export function PinkBow({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 100 80"
      className={className}
      style={{ width: 54, height: 44, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.16))', ...style }}
      fill="none"
    >
      {/* Left ribbon tail */}
      <path d="M46 42 C36 55, 28 68, 22 76 L34 72 L40 77 C43 65, 47 52, 49 44 Z" fill="#F06292" />
      {/* Right ribbon tail */}
      <path d="M54 42 C64 55, 72 68, 78 76 L66 72 L60 77 C57 65, 53 52, 51 44 Z" fill="#EC407A" />
      {/* Left loop */}
      <path
        d="M48 36 C32 14, 6 16, 10 38 C13 52, 34 46, 48 40 Z"
        fill="#F48FB1"
        stroke="#E91E63"
        strokeWidth="1.2"
      />
      <path d="M44 37 C32 24, 18 26, 18 36 C19 42, 32 42, 44 38 Z" fill="#F8BBD0" opacity="0.65" />
      {/* Right loop */}
      <path
        d="M52 36 C68 14, 94 16, 90 38 C87 52, 66 46, 52 40 Z"
        fill="#F48FB1"
        stroke="#E91E63"
        strokeWidth="1.2"
      />
      <path d="M56 37 C68 24, 82 26, 82 36 C81 42, 68 42, 56 38 Z" fill="#F8BBD0" opacity="0.65" />
      {/* Center knot */}
      <rect x="43" y="30" width="14" height="14" rx="6" fill="#EC407A" stroke="#D81B60" strokeWidth="1.2" />
    </svg>
  );
}

export function TeddySticker({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 80 86"
      className={className}
      style={{ width: 58, height: 62, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))', ...style }}
      fill="none"
    >
      {/* Ears */}
      <circle cx="22" cy="20" r="10" fill="#B8733E" />
      <circle cx="22" cy="20" r="5.5" fill="#E6B89C" />
      <circle cx="58" cy="20" r="10" fill="#B8733E" />
      <circle cx="58" cy="20" r="5.5" fill="#E6B89C" />
      {/* Body */}
      <ellipse cx="40" cy="60" rx="19" ry="20" fill="#C67D46" />
      <ellipse cx="40" cy="61" rx="11" ry="13" fill="#E6B89C" />
      {/* Arms */}
      <ellipse cx="19" cy="56" rx="7" ry="11" transform="rotate(20 19 56)" fill="#B8733E" />
      <ellipse cx="61" cy="56" rx="7" ry="11" transform="rotate(-20 61 56)" fill="#B8733E" />
      {/* Feet */}
      <ellipse cx="27" cy="76" rx="8" ry="6" fill="#B8733E" />
      <ellipse cx="53" cy="76" rx="8" ry="6" fill="#B8733E" />
      {/* Head */}
      <circle cx="40" cy="34" r="20" fill="#C67D46" />
      {/* Snout */}
      <ellipse cx="40" cy="40" rx="9" ry="7" fill="#F2D2BD" />
      <ellipse cx="40" cy="37" rx="3.8" ry="2.6" fill="#4E2C1B" />
      <path d="M40 39.5 L40 43 M37 42 Q40 45 43 42" stroke="#4E2C1B" strokeWidth="1.4" strokeLinecap="round" />
      {/* Eyes */}
      <circle cx="32" cy="31" r="2.5" fill="#2B1B12" />
      <circle cx="48" cy="31" r="2.5" fill="#2B1B12" />
      <circle cx="31.2" cy="30.2" r="0.8" fill="#FFFFFF" />
      <circle cx="47.2" cy="30.2" r="0.8" fill="#FFFFFF" />
      {/* Little heart */}
      <path
        d="M40 66 C40 66 34 61 34 57.5 C34 55.5 35.8 54 37.5 54 C38.8 54 39.6 54.8 40 55.6 C40.4 54.8 41.2 54 42.5 54 C44.2 54 46 55.5 46 57.5 C46 61 40 66 40 66 Z"
        fill="#E53935"
      />
    </svg>
  );
}

export function RoseAccent({ className = '', style = {} }) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={{ width: 96, height: 96, ...style }} fill="none">
      {/* Leaves */}
      <path d="M22 76 C10 62, 16 40, 34 46 C38 60, 34 72, 22 76 Z" fill="#2E5A36" opacity="0.85" />
      <path d="M84 90 C98 82, 102 62, 84 58 C76 68, 76 80, 84 90 Z" fill="#244A2C" opacity="0.85" />
      <path d="M36 96 C26 108, 42 116, 54 102 C50 92, 42 90, 36 96 Z" fill="#2E5A36" opacity="0.8" />
      {/* Outer petals */}
      <circle cx="58" cy="56" r="30" fill="#B71C1C" />
      <path d="M32 54 C28 32, 54 20, 74 34 C86 44, 86 72, 64 82 C42 88, 32 72, 32 54 Z" fill="#C62828" />
      <path d="M40 52 C40 36, 62 30, 74 44 C82 56, 72 74, 54 74 C40 74, 40 60, 40 52 Z" fill="#D32F2F" />
      {/* Inner spiral */}
      <path d="M48 52 C48 42, 62 40, 66 50 C68 60, 56 66, 50 58 C46 53, 53 46, 58 49" stroke="#8E0000" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="56" cy="53" r="5" fill="#9A0007" />
    </svg>
  );
}

export function Balloon({ color = '#E96B7D', style = {} }) {
  return (
    <svg viewBox="0 0 46 80" style={{ width: 34, height: 60, ...style }} fill="none">
      <path d="M23 50 C20 60, 26 68, 22 79" stroke="#C59B9D" strokeWidth="1.2" />
      <ellipse cx="23" cy="24" rx="18" ry="22" fill={color} />
      <ellipse cx="17" cy="16" rx="4" ry="8" transform="rotate(-15 17 16)" fill="#FFFFFF" opacity="0.35" />
      <polygon points="20,46 26,46 23,50" fill={color} />
    </svg>
  );
}
