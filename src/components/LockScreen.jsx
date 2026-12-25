import React, { useState } from 'react';
import { Lock, Heart, Delete } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CARD_CONFIG } from '../data/cardContent';
import { PinkBow, TeddySticker, RoseAccent } from './Decorations';

export default function LockScreen({ onUnlock }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const handleDigit = (digit) => {
    if (unlocked || code.length >= 4) return;
    const next = code + digit;
    setCode(next);
    setError(false);

    if (next.length === 4) {
      if (next === CARD_CONFIG.secretCode) {
        setUnlocked(true);
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#ff4d6d', '#ffb3c1', '#ffffff', '#ffd166'],
        });
        setTimeout(() => {
          onUnlock();
        }, 950);
      } else {
        setError(true);
        setTimeout(() => {
          setCode('');
          setError(false);
        }, 500);
      }
    }
  };

  const handleBackspace = () => {
    if (unlocked) return;
    setCode((prev) => prev.slice(0, -1));
    setError(false);
  };

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        background: 'radial-gradient(circle at 50% 35%, #b31932 0%, #8e0c21 65%, #6d0718 100%)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
        overflow: 'hidden',
        color: '#ffffff',
      }}
    >
      {/* Corner Roses */}
      <RoseAccent style={{ position: 'absolute', top: -14, left: -14, width: 130, height: 130, opacity: 0.9 }} />
      <RoseAccent style={{ position: 'absolute', bottom: -18, right: -16, width: 140, height: 140, opacity: 0.85, transform: 'rotate(160deg)' }} />

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '48px',
          maxWidth: 820,
          width: '100%',
          zIndex: 2,
        }}
      >
        {/* Tilted Polaroid */}
        <div
          className="animate-float"
          style={{
            position: 'relative',
            backgroundColor: '#ffffff',
            padding: '14px 14px 44px 14px',
            borderRadius: '4px',
            boxShadow: '0 22px 48px rgba(0, 0, 0, 0.38)',
            transform: 'rotate(-2.5deg)',
            width: 245,
          }}
        >
          <PinkBow style={{ position: 'absolute', top: -18, right: -16, zIndex: 4, transform: 'rotate(14deg)' }} />
          <div style={{ width: '100%', height: 245, overflow: 'hidden', background: '#f3e7e9' }}>
            <img
              src={CARD_CONFIG.lockScreen.photo}
              alt={CARD_CONFIG.recipientName}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            className="font-handwritten"
            style={{
              position: 'absolute',
              bottom: 10,
              left: 0,
              right: 0,
              textAlign: 'center',
              color: '#3a2225',
              fontSize: '1.45rem',
              fontWeight: 600,
              letterSpacing: '0.5px',
            }}
          >
            {CARD_CONFIG.lockScreen.photoCaption}
          </div>
          <TeddySticker style={{ position: 'absolute', bottom: -16, left: -20, zIndex: 4, transform: 'rotate(-8deg)' }} />
        </div>

        {/* Keypad Column */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 240 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: unlocked ? 'rgba(255, 105, 135, 0.35)' : 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 14,
              transition: 'all 0.3s ease',
            }}
          >
            {unlocked ? <Heart size={20} fill="#ff758f" color="#ff758f" /> : <Lock size={18} color="#ffd5dc" />}
          </div>

          <p className="font-handwritten" style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.82)', marginBottom: 2 }}>
            {CARD_CONFIG.lockScreen.subtitle}
          </p>
          <h1 className="font-serif-display" style={{ fontSize: '1.6rem', fontWeight: 500, marginBottom: 18 }}>
            {unlocked ? CARD_CONFIG.lockScreen.unlockedText : CARD_CONFIG.lockScreen.title}
          </h1>

          {/* 4 Passcode Dots */}
          <div
            className={error ? 'animate-shake' : ''}
            style={{ display: 'flex', gap: 12, marginBottom: 10 }}
          >
            {[0, 1, 2, 3].map((i) => {
              const filled = i < code.length;
              return (
                <div
                  key={i}
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '50%',
                    backgroundColor: error ? '#ff8fa3' : filled ? '#ffffff' : 'rgba(255,255,255,0.28)',
                    border: '1px solid rgba(255,255,255,0.5)',
                    transition: 'all 0.18s ease',
                    transform: filled ? 'scale(1.15)' : 'scale(1)',
                  }}
                />
              );
            })}
          </div>

          <p
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              color: 'rgba(255,255,255,0.6)',
              marginBottom: 20,
              textTransform: 'uppercase',
            }}
          >
            {CARD_CONFIG.hint}
          </p>

          {/* 3x4 Keypad */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 56px)',
              gap: '12px',
              justifyItems: 'center',
            }}
          >
            {digits.map((d) => (
              <KeypadButton key={d} label={d} onClick={() => handleDigit(d)} />
            ))}
            <div />
            <KeypadButton label="0" onClick={() => handleDigit('0')} />
            <button
              type="button"
              onClick={handleBackspace}
              aria-label="Backspace"
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.22)',
                background: 'rgba(255,255,255,0.08)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.15s ease, transform 0.1s ease',
              }}
              onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.94)')}
              onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <Delete size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function KeypadButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: 54,
        height: 54,
        borderRadius: '50%',
        border: '1px solid rgba(255, 255, 255, 0.22)',
        background: 'rgba(255, 255, 255, 0.1)',
        color: '#ffffff',
        fontSize: '1.1rem',
        fontWeight: 400,
        cursor: 'pointer',
        backdropFilter: 'blur(6px)',
        transition: 'background 0.15s ease, transform 0.1s ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.22)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)')}
      onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.93)')}
      onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      {label}
    </button>
  );
}
