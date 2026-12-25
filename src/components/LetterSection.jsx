import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { CARD_CONFIG } from '../data/cardContent';
import { RoseAccent } from './Decorations';

export default function LetterSection() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="section-block" style={{ paddingTop: 48, paddingBottom: 52 }}>
      <p className="section-eyebrow">{CARD_CONFIG.letter.eyebrow}</p>
      <h2 className="section-title" style={{ marginBottom: 28 }}>
        {CARD_CONFIG.letter.title}
      </h2>

      {!opened ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Sealed Envelope */}
          <div
            onClick={() => setOpened(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setOpened(true)}
            aria-label="Open sealed letter"
            style={{
              width: 286,
              height: 190,
              position: 'relative',
              background: 'linear-gradient(180deg, #f3dfd0 0%, #ebd1be 100%)',
              borderRadius: 10,
              boxShadow: '0 16px 34px rgba(80, 35, 25, 0.16)',
              cursor: 'pointer',
              overflow: 'hidden',
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            {/* Envelope Flap */}
            <svg
              viewBox="0 0 286 190"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              <polygon points="0,0 143,106 286,0" fill="#f9ebdf" stroke="#dfc1ad" strokeWidth="1" />
              <polygon points="0,190 118,96 0,0" fill="#efd8c7" opacity="0.6" />
              <polygon points="286,190 168,96 286,0" fill="#ead0bd" opacity="0.6" />
            </svg>

            {/* Red Wax Heart Seal */}
            <div
              style={{
                position: 'absolute',
                top: '52%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, #d62839, #8d0b1a)',
                boxShadow: '0 5px 14px rgba(130, 10, 25, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid rgba(255,255,255,0.2)',
              }}
            >
              <Heart size={20} fill="#ffb3c1" color="#ffb3c1" />
            </div>
          </div>

          <p className="helper-caption" style={{ marginTop: 18 }}>
            {CARD_CONFIG.letter.instruction}
          </p>
        </div>
      ) : (
        /* Revealed Letter Paper */
        <div
          className="animate-fade-up"
          style={{
            backgroundColor: '#fffdfb',
            borderRadius: 10,
            padding: '30px 24px 28px',
            textAlign: 'left',
            boxShadow: '0 14px 36px rgba(70, 25, 30, 0.12)',
            border: '1px solid #f0e1da',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <RoseAccent style={{ position: 'absolute', top: -18, right: -18, width: 78, height: 78, opacity: 0.55 }} />

          <h3
            className="font-handwritten"
            style={{
              fontSize: '1.85rem',
              color: '#a3122a',
              marginBottom: 16,
              fontWeight: 600,
            }}
          >
            {CARD_CONFIG.letter.heading}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {CARD_CONFIG.letter.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="font-letter"
                style={{
                  fontSize: '1.08rem',
                  lineHeight: 1.68,
                  color: '#3c2a2c',
                  fontStyle: 'italic',
                }}
              >
                {para}
              </p>
            ))}
          </div>

          <div style={{ marginTop: 22, textAlign: 'right' }}>
            <p className="font-letter" style={{ fontSize: '1rem', fontStyle: 'italic', color: '#7c6668' }}>
              {CARD_CONFIG.letter.signOffPrefix}
            </p>
            <p className="font-handwritten" style={{ fontSize: '1.7rem', color: '#a3122a', fontWeight: 600 }}>
              {CARD_CONFIG.letter.signOffName}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
