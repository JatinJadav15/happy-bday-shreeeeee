import React from 'react';
import { CARD_CONFIG } from '../data/cardContent';

export default function ReasonsSection() {
  return (
    <section
      className="section-block"
      style={{
        background: 'linear-gradient(180deg, #fcf7f2 0%, #f9eef0 100%)',
        paddingTop: 44,
        paddingBottom: 56,
      }}
    >
      <p className="section-eyebrow">{CARD_CONFIG.reasons.eyebrow}</p>
      <h2 className="section-title" style={{ marginBottom: 28 }}>
        {CARD_CONFIG.reasons.title}
      </h2>

      {/* 2x2 Sticky Notes Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 16,
          maxWidth: 336,
          margin: '0 auto 24px',
        }}
      >
        {CARD_CONFIG.reasons.notes.map((note, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: note.color,
              padding: '22px 14px 18px',
              borderRadius: 4,
              boxShadow: '0 8px 18px rgba(70, 30, 35, 0.1)',
              transform: `rotate(${note.rotate})`,
              position: 'relative',
              minHeight: 112,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s ease',
            }}
          >
            {/* Washi Tape Accent */}
            <div
              style={{
                position: 'absolute',
                top: -7,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 40,
                height: 14,
                backgroundColor: 'rgba(255, 255, 255, 0.65)',
                border: '1px solid rgba(200, 180, 180, 0.35)',
                borderRadius: 2,
              }}
            />
            <p
              className="font-handwritten"
              style={{
                fontSize: '1.18rem',
                lineHeight: 1.25,
                color: '#3c2528',
              }}
            >
              {note.text}
            </p>
          </div>
        ))}
      </div>

      <p className="helper-caption">{CARD_CONFIG.reasons.footer}</p>
    </section>
  );
}
