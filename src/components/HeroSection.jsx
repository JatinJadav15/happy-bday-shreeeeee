import React from 'react';
import { ChevronDown } from 'lucide-react';
import { CARD_CONFIG } from '../data/cardContent';
import { PinkBow, Balloon, RoseAccent } from './Decorations';

export default function HeroSection() {
  return (
    <section
      className="section-block animate-fade-up"
      style={{
        paddingTop: 48,
        paddingBottom: 40,
        background: 'linear-gradient(180deg, #f9edf0 0%, #fcf7f2 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating Balloons & Rose Accents */}
      <div className="animate-balloon" style={{ position: 'absolute', left: 16, top: 210, opacity: 0.9 }}>
        <Balloon color="#E96B7D" />
      </div>
      <div className="animate-balloon" style={{ position: 'absolute', right: 20, top: 64, animationDelay: '1.2s', opacity: 0.85 }}>
        <Balloon color="#F48FB1" />
      </div>
      <RoseAccent style={{ position: 'absolute', right: -22, top: 210, width: 90, height: 90, opacity: 0.78 }} />

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
        <PinkBow style={{ width: 60, height: 48 }} />
      </div>

      <p
        style={{
          fontSize: '0.66rem',
          letterSpacing: '0.2em',
          color: '#9e7a7d',
          textTransform: 'uppercase',
          marginBottom: 14,
        }}
      >
        {CARD_CONFIG.hero.eyebrow}
      </p>

      <h1
        className="font-serif-display"
        style={{
          fontSize: '3.05rem',
          fontWeight: 600,
          lineHeight: 1.04,
          letterSpacing: '-0.015em',
          marginBottom: 10,
          background: 'linear-gradient(135deg, #3b1720 0%, #8f142b 58%, #c93855 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        Happy
        <br />
        <span style={{ fontStyle: 'italic', fontWeight: 500 }}>Birthday</span>
      </h1>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          marginBottom: 22,
        }}
      >
        <span
          style={{
            width: 36,
            height: 1,
            backgroundColor: 'rgba(158, 17, 39, 0.35)',
            display: 'inline-block',
          }}
        />
        <span
          className="font-note"
          style={{
            fontSize: '2.15rem',
            fontWeight: 600,
            color: '#9e1127',
            letterSpacing: '0.06em',
            lineHeight: 1,
          }}
        >
          {CARD_CONFIG.hero.name}
        </span>
      </div>

      <p
        style={{
          fontSize: '0.9rem',
          lineHeight: 1.7,
          color: '#5f4b4d',
          maxWidth: 320,
          margin: '0 auto 36px',
        }}
      >
        {CARD_CONFIG.hero.message}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <span className="font-handwritten" style={{ fontSize: '1.1rem', color: '#a45b63' }}>
          {CARD_CONFIG.hero.scrollPrompt}
        </span>
        <ChevronDown size={16} color="#a45b63" />
      </div>
    </section>
  );
}
