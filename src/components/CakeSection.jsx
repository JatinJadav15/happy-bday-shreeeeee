import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CARD_CONFIG } from '../data/cardContent';

export default function CakeSection() {
  const [litCandles, setLitCandles] = useState(
    Array(CARD_CONFIG.cake.candleCount).fill(true)
  );

  const remaining = litCandles.filter(Boolean).length;
  const allOut = remaining === 0;

  const blowOut = (index) => {
    if (!litCandles[index]) return;
    const next = [...litCandles];
    next[index] = false;
    setLitCandles(next);

    if (next.every((v) => !v)) {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors: ['#ff4d6d', '#ffb3c1', '#ffd166', '#ffffff'],
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors: ['#ff4d6d', '#ffb3c1', '#ffd166', '#ffffff'],
      });
    }
  };

  // Candle positions (% horizontally, top offset in px) arranged across the cake top
  const candleLayout = [
    { left: '28%', top: 18, color: '#F48FB1' },
    { left: '39%', top: 10, color: '#90CAF9' },
    { left: '50%', top: 6, color: '#FFE082' },
    { left: '61%', top: 10, color: '#CE93D8' },
    { left: '72%', top: 18, color: '#F48FB1' },
  ];

  return (
    <section className="section-block" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <p className="section-eyebrow">{CARD_CONFIG.cake.eyebrow}</p>
      <h2 className="section-title" style={{ marginBottom: 14 }}>
        {CARD_CONFIG.cake.title}
      </h2>

      {/* Realistic Cake Photo + Interactive Candle Overlay */}
      <div
        style={{
          position: 'relative',
          width: 295,
          height: 270,
          margin: '0 auto 10px',
          userSelect: 'none',
        }}
      >
        <img
          src="/photos/cake-chocolate-strawberries.jpg"
          alt="Chocolate strawberry birthday cake"
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            mixBlendMode: 'multiply',
            display: 'block',
            pointerEvents: 'none',
          }}
        />

        {/* 5 Interactive Candles */}
        {candleLayout.map((candle, idx) => {
          const isLit = litCandles[idx];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => blowOut(idx)}
              aria-label={`Blow out candle ${idx + 1}`}
              style={{
                position: 'absolute',
                left: candle.left,
                top: candle.top,
                transform: 'translateX(-50%)',
                background: 'transparent',
                border: 'none',
                padding: '4px 8px',
                cursor: isLit ? 'pointer' : 'default',
                zIndex: 5,
              }}
            >
              <svg viewBox="0 0 28 84" style={{ width: 24, height: 74, overflow: 'visible' }}>
                {/* Flame or Smoke */}
                {isLit ? (
                  <g className="animate-flicker" style={{ transformOrigin: '14px 32px' }}>
                    <circle cx="14" cy="20" r="14" fill="rgba(255, 193, 7, 0.28)" />
                    <path
                      d="M14 2 C6 14, 7 29, 14 31 C21 29, 22 14, 14 2 Z"
                      fill="#FF9800"
                    />
                    <path
                      d="M14 10 C10 18, 10.5 28, 14 29 C17.5 28, 18 18, 14 10 Z"
                      fill="#FFF59D"
                    />
                  </g>
                ) : (
                  <path
                    d="M14 29 Q10 20 16 12"
                    stroke="rgba(120, 110, 110, 0.5)"
                    strokeWidth="1.8"
                    fill="none"
                    strokeLinecap="round"
                  />
                )}
                {/* Wick */}
                <line x1="14" y1="31" x2="14" y2="38" stroke="#3E2723" strokeWidth="2" strokeLinecap="round" />
                {/* Candle Body */}
                <rect
                  x="9"
                  y="38"
                  width="10"
                  height="42"
                  rx="3"
                  fill={candle.color}
                  stroke="rgba(0,0,0,0.12)"
                  strokeWidth="0.8"
                />
                {/* Stripe */}
                <path
                  d="M9 50 L19 44 M9 62 L19 56 M9 74 L19 68"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  opacity="0.72"
                />
              </svg>
            </button>
          );
        })}
      </div>

      {!allOut ? (
        <>
          <p className="font-handwritten" style={{ fontSize: '1.12rem', color: '#8f6c6f' }}>
            {CARD_CONFIG.cake.instruction}
          </p>
          <p
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              color: '#b48f92',
              marginTop: 6,
              textTransform: 'uppercase',
            }}
          >
            {remaining} {remaining === 1 ? 'CANDLE' : 'CANDLES'} LEFT
          </p>
        </>
      ) : (
        <div className="animate-fade-up" style={{ marginTop: 8 }}>
          <p className="font-serif-display" style={{ fontSize: '1.25rem', color: '#a3122a', marginBottom: 4 }}>
            {CARD_CONFIG.cake.wishTitle}
          </p>
          <p className="font-handwritten" style={{ fontSize: '1.1rem', color: '#7c6668' }}>
            {CARD_CONFIG.cake.wishSubtitle}
          </p>
        </div>
      )}
    </section>
  );
}
