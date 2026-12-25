import React, { useState } from 'react';
import { CARD_CONFIG } from '../data/cardContent';
import { RoseAccent } from './Decorations';

export default function MomentsSection() {
  const photos = CARD_CONFIG.moments.photos;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
      setIsAnimating(false);
    }, 240);
  };

  return (
    <section
      className="section-block"
      style={{
        background: 'linear-gradient(180deg, #fcf7f2 0%, #f8ece8 100%)',
        paddingTop: 48,
        paddingBottom: 56,
        overflow: 'hidden',
      }}
    >
      <RoseAccent style={{ position: 'absolute', right: -20, top: 20, width: 92, height: 92, opacity: 0.72 }} />

      <p className="section-eyebrow">{CARD_CONFIG.moments.eyebrow}</p>
      <h2 className="section-title" style={{ marginBottom: 28 }}>
        {CARD_CONFIG.moments.title}
      </h2>

      {/* Polaroid Stack */}
      <div
        onClick={handleNext}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleNext()}
        aria-label="Next memory photo"
        style={{
          position: 'relative',
          width: 248,
          height: 300,
          margin: '0 auto 24px',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        {photos.map((photo, idx) => {
          const offset = (idx - activeIndex + photos.length) % photos.length;
          const isTop = offset === 0;
          const rotations = [0, -5, 4, -3, 5];
          const translateXs = [0, -10, 10, -6, 6];
          const translateYs = [0, 4, 6, 8, 10];

          const zIndex = photos.length - offset;
          const transform =
            isTop && isAnimating
              ? 'translateX(120px) rotate(14deg) scale(0.95)'
              : `translate(${translateXs[offset] || 0}px, ${translateYs[offset] || 0}px) rotate(${rotations[offset] || 0}deg)`;

          return (
            <div
              key={photo.src}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: '#ffffff',
                padding: '12px 12px 46px 12px',
                borderRadius: 4,
                boxShadow: isTop
                  ? '0 18px 36px rgba(60, 20, 25, 0.2)'
                  : '0 8px 20px rgba(60, 20, 25, 0.1)',
                zIndex,
                transform,
                opacity: isTop && isAnimating ? 0 : 1,
                transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease',
              }}
            >
              <div style={{ width: '100%', height: '100%', overflow: 'hidden', background: '#f1e5e6' }}>
                <img
                  src={photo.src}
                  alt={photo.caption}
                  draggable={false}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <p
                className="font-handwritten"
                style={{
                  position: 'absolute',
                  bottom: 10,
                  left: 10,
                  right: 10,
                  textAlign: 'center',
                  fontSize: '1.25rem',
                  color: '#3c2528',
                }}
              >
                {photo.caption}
              </p>
            </div>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 10 }}>
        {photos.map((_, idx) => (
          <span
            key={idx}
            style={{
              width: idx === activeIndex ? 16 : 6,
              height: 6,
              borderRadius: 99,
              backgroundColor: idx === activeIndex ? '#a3122a' : '#dfc6c8',
              transition: 'all 0.25s ease',
            }}
          />
        ))}
      </div>

      <p className="helper-caption">{CARD_CONFIG.moments.instruction}</p>
    </section>
  );
}
