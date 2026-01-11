import React, { useState } from 'react';
import FloatingHeader from './components/FloatingHeader';
import Hero from './components/Hero';
import TextMarquee from './components/TextMarquee';
import ReformGrid from './components/ReformGrid';
import VideoSection from './components/VideoSection';
import VotingProcess from './components/VotingProcess';
import CTA from './components/CTA';
import Footer from './components/Footer';
import SnowEffect from './components/SnowEffect';

function App() {
  const [isSnowEnabled, setIsSnowEnabled] = useState(false);

  return (
    <div className="min-h-screen selection:bg-emerald-200 selection:text-emerald-900 font-sans">
      <SnowEffect isEnabled={isSnowEnabled} />
      <FloatingHeader isSnowEnabled={isSnowEnabled} onToggleSnow={() => setIsSnowEnabled(!isSnowEnabled)} />
      <main>
        <Hero />
        <TextMarquee />
        <ReformGrid />
        <VideoSection />
        <VotingProcess />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;