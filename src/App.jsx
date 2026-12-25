import React, { useState } from 'react';
import LockScreen from './components/LockScreen';
import HeroSection from './components/HeroSection';
import CakeSection from './components/CakeSection';
import MomentsSection from './components/MomentsSection';
import SongSection from './components/SongSection';
import AlbumSection from './components/AlbumSection';
import LetterSection from './components/LetterSection';
import ReasonsSection from './components/ReasonsSection';
import FinaleSection from './components/FinaleSection';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <LockScreen onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div className="card-outer-bg">
      <main className="card-shell">
        <HeroSection />
        <CakeSection />
        <MomentsSection />
        <SongSection />
        <AlbumSection />
        <LetterSection />
        <ReasonsSection />
        <FinaleSection />
      </main>
    </div>
  );
}
