import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CARD_CONFIG } from '../data/cardContent';
import { PinkBow, RoseAccent } from './Decorations';

export default function FinaleSection() {
  const [revealed, setRevealed] = useState(false);

  const handleHeartTap = () => {
    setRevealed(true);
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.72 },
      colors: ['#ff4d6d', '#ff8fa3', '#ffffff', '#ffd166'],
    });
  };

  return (
    <section
      className="section-block"
      style={{
        background: 'radial-gradient(circle at 50% 35%, #b31932 0%, #8c0c21 75%, #6d0718 100%)',
        color: '#ffffff',
        paddingTop: 58,
        paddingBottom: 68,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RoseAccent style={{ position: 'absolute', top: -18, left: -18, width: 100, height: 100, opacity: 0.75 }} />

      <p className="font-handwritten" style={{ fontSize: '1.3rem', color: 'rgba(255,255,255,0.85)', marginBottom: 20 }}>
        {CARD_CONFIG.finale.eyebrow}
      </p>

      {/* Glowing Interactive Heart */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
        <button
          type="button"
          onClick={handleHeartTap}
          aria-label="Tap heart for final surprise"
          className="animate-heartbeat"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 8,
            filter: 'drop-shadow(0 10px 24px rgba(255, 80, 115, 0.55))',
          }}
        >
          <svg viewBox="0 0 100 92" style={{ width: 84, height: 78 }}>
            <defs>
              <radialGradient id="heartGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ff8fa3" />
                <stop offset="60%" stopColor="#ff4d6d" />
                <stop offset="100%" stopColor="#c9184a" />
              </radialGradient>
            </defs>
            <path
              d="M50 86 C50 86 10 60 10 30 C10 15 22 4 36 4 C44 4 48 9 50 14 C52 9 56 4 64 4 C78 4 90 15 90 30 C90 60 50 86 50 86 Z"
              fill="url(#heartGrad)"
            />
          </svg>
        </button>
      </div>

      {!revealed ? (
        <p className="font-handwritten" style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.72)' }}>
          {CARD_CONFIG.finale.instruction}
        </p>
      ) : (
        <div className="animate-fade-up" style={{ marginTop: 18 }}>
          <h2 className="font-serif-display" style={{ fontSize: '1.85rem', fontWeight: 500, marginBottom: 14 }}>
            {CARD_CONFIG.finale.title}
          </h2>

          <p
            style={{
              fontSize: '0.9rem',
              lineHeight: 1.72,
              color: 'rgba(255,255,255,0.88)',
              maxWidth: 320,
              margin: '0 auto 24px',
            }}
          >
            {CARD_CONFIG.finale.message}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <PinkBow style={{ width: 52, height: 42 }} />
          </div>

          <p className="font-handwritten" style={{ fontSize: '1.45rem', color: '#ffd5dc' }}>
            {CARD_CONFIG.finale.signOff}
          </p>
        </div>
      )}
    </section>
  );
}
