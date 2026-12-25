import React, { useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { CARD_CONFIG } from '../data/cardContent';
import { RoseAccent } from './Decorations';

export default function AlbumSection() {
  const [currentPage, setCurrentPage] = useState(0);
  const dragStartX = useRef(null);

  const pages = [
    { type: 'cover' },
    ...CARD_CONFIG.album.pages.map((p, i) => ({ type: 'photo', ...p, num: i + 1 })),
    { type: 'back' },
  ];

  const totalPages = pages.length;

  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;

    if (dx < -35) {
      nextPage();
    } else if (dx > 35) {
      prevPage();
    } else {
      // Tap/click on left 35% goes back, right 65% goes forward
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      if (relX < rect.width * 0.35 && currentPage > 0) {
        prevPage();
      } else if (currentPage < totalPages - 1) {
        nextPage();
      } else {
        setCurrentPage(0);
      }
    }
  };

  return (
    <section
      className="section-block"
      style={{
        background: 'linear-gradient(180deg, #fcf7f2 0%, #f8ece8 100%)',
        paddingTop: 48,
        paddingBottom: 52,
        overflow: 'hidden',
      }}
    >
      <RoseAccent style={{ position: 'absolute', left: -24, top: 24, width: 92, height: 92, opacity: 0.72 }} />

      <p className="section-eyebrow">{CARD_CONFIG.album.eyebrow}</p>
      <h2 className="section-title" style={{ marginBottom: 26 }}>
        {CARD_CONFIG.album.title}
      </h2>

      {/* 3D Interactive Book */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{
          position: 'relative',
          width: 256,
          height: 344,
          margin: '0 auto 20px',
          perspective: '1400px',
          cursor: 'grab',
          userSelect: 'none',
          touchAction: 'pan-y',
        }}
      >
        {/* Book Base Shadow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '4px 10px 10px 4px',
            boxShadow: '0 20px 40px rgba(70, 15, 25, 0.24)',
            background: '#7d0a1c',
          }}
        />

        {pages.map((page, idx) => {
          const isFlipped = idx < currentPage;
          const zIndex = isFlipped ? idx + 1 : totalPages - idx;

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                inset: 0,
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                transition: 'transform 0.65s cubic-bezier(0.25, 0.8, 0.25, 1)',
                zIndex,
                borderRadius: '4px 10px 10px 4px',
                backfaceVisibility: 'hidden',
                boxShadow: isFlipped
                  ? 'none'
                  : 'inset 8px 0 18px rgba(0,0,0,0.08), 2px 4px 14px rgba(0,0,0,0.14)',
              }}
            >
              {page.type === 'cover' && (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(145deg, #b8142e 0%, #8e0b20 100%)',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 24,
                    borderRadius: '4px 10px 10px 4px',
                    borderLeft: '7px solid #6b0717',
                    textAlign: 'center',
                    position: 'relative',
                  }}
                >
                  <Heart size={24} fill="#ff758f" color="#ff758f" style={{ marginBottom: 16 }} />
                  <h3 className="font-serif-display" style={{ fontSize: '1.65rem', fontWeight: 500, marginBottom: 8 }}>
                    {CARD_CONFIG.album.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.68rem',
                      letterSpacing: '0.2em',
                      color: 'rgba(255,255,255,0.78)',
                      marginBottom: 24,
                    }}
                  >
                    {CARD_CONFIG.coupleTitle}
                  </p>
                  <span
                    style={{
                      fontSize: '0.6rem',
                      letterSpacing: '0.22em',
                      color: 'rgba(255,255,255,0.68)',
                      borderTop: '1px solid rgba(255,255,255,0.25)',
                      paddingTop: 10,
                    }}
                  >
                    {CARD_CONFIG.album.coverSubtitle}
                  </span>

                  {/* Subtle corner peel hint */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: 24,
                      height: 24,
                      background: 'linear-gradient(135deg, transparent 50%, rgba(255,255,255,0.22) 50%)',
                      borderBottomRightRadius: 10,
                    }}
                  />
                </div>
              )}

              {page.type === 'photo' && (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#fffdfb',
                    padding: '18px 16px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderRadius: '4px 10px 10px 4px',
                    borderLeft: '5px solid #e6d6cf',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: 246,
                      borderRadius: 4,
                      overflow: 'hidden',
                      backgroundColor: '#f3e7e9',
                      boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.05)',
                    }}
                  >
                    <img
                      src={page.src}
                      alt={page.caption}
                      draggable={false}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                    <p className="font-handwritten" style={{ fontSize: '1.22rem', color: '#4a3033' }}>
                      {page.caption}
                    </p>
                    <span style={{ fontSize: '0.7rem', color: '#b49497' }}>0{page.num}</span>
                  </div>

                  {/* Subtle corner curl */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: 22,
                      height: 22,
                      background: 'linear-gradient(135deg, transparent 50%, #ead8d0 50%)',
                      borderBottomRightRadius: 10,
                    }}
                  />
                </div>
              )}

              {page.type === 'back' && (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(145deg, #a3122a 0%, #7d0a1c 100%)',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 24,
                    borderRadius: '4px 10px 10px 4px',
                    textAlign: 'center',
                  }}
                >
                  <Heart size={20} fill="#ff758f" color="#ff758f" style={{ marginBottom: 14 }} />
                  <p className="font-serif-display" style={{ fontSize: '1.35rem', fontStyle: 'italic', marginBottom: 6 }}>
                    {CARD_CONFIG.album.backTitle}
                  </p>
                  <p className="font-handwritten" style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.85)' }}>
                    {CARD_CONFIG.album.backSubtitle}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 8 }}>
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentPage(idx)}
            aria-label={`Go to album page ${idx + 1}`}
            style={{
              width: idx === currentPage ? 16 : 6,
              height: 6,
              borderRadius: 99,
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              backgroundColor: idx === currentPage ? '#a3122a' : '#dfc6c8',
              transition: 'all 0.25s ease',
            }}
          />
        ))}
      </div>

      <p className="helper-caption">{CARD_CONFIG.album.instruction}</p>
    </section>
  );
}
