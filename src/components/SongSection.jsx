import React, { useState } from 'react';
import { CARD_CONFIG } from '../data/cardContent';

export default function SongSection() {
  const [spinning, setSpinning] = useState(true);

  return (
    <section className="section-block" style={{ paddingTop: 44, paddingBottom: 48 }}>
      <p className="section-eyebrow">{CARD_CONFIG.song.eyebrow}</p>
      <h2 className="section-title" style={{ marginBottom: 24 }}>
        {CARD_CONFIG.song.title}
      </h2>

      {/* Dark Vinyl & Spotify Card */}
      <div
        onClick={() => setSpinning((s) => !s)}
        style={{
          background: 'linear-gradient(155deg, #271a1c 0%, #150e10 100%)',
          borderRadius: 18,
          padding: '22px 18px 18px',
          color: '#ffffff',
          boxShadow: '0 20px 42px rgba(35, 12, 16, 0.28)',
          maxWidth: 340,
          margin: '0 auto',
          textAlign: 'left',
        }}
      >
        {/* Top Row: Vinyl Record + Handwritten Note */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
          {/* Vinyl Disc */}
          <div
            className={spinning ? 'animate-spin-slow' : ''}
            style={{
              width: 82,
              height: 82,
              borderRadius: '50%',
              background:
                'repeating-radial-gradient(circle, #181818 0px, #181818 3px, #2b2b2b 4px, #181818 5px)',
              border: '2px solid rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 6px 16px rgba(0,0,0,0.45)',
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #a8dadc, #457b9d)',
                border: '3px solid #111',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#111' }} />
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <p className="font-handwritten" style={{ fontSize: '1.18rem', lineHeight: 1.2, color: '#f4e6e8' }}>
              {CARD_CONFIG.song.cardNote}
            </p>
            <p
              style={{
                fontSize: '0.62rem',
                letterSpacing: '0.18em',
                color: '#d2a2a8',
                marginTop: 6,
              }}
            >
              {CARD_CONFIG.song.pressPlay}
            </p>
            <p className="font-handwritten" style={{ fontSize: '1.05rem', color: '#e56b6f', marginTop: 2 }}>
              {CARD_CONFIG.song.whisper}
            </p>
          </div>
        </div>

        {/* Spotify Embed */}
        <div style={{ borderRadius: 12, overflow: 'hidden' }} onClick={(e) => e.stopPropagation()}>
          <iframe
            title="Our Song - Spotify"
            src={`https://open.spotify.com/embed/track/${CARD_CONFIG.song.spotifyTrackId}?utm_source=generator&theme=0`}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ display: 'block', borderRadius: 12 }}
          />
        </div>
      </div>

      <p className="helper-caption">{CARD_CONFIG.song.footer}</p>
    </section>
  );
}
