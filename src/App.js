import React, { useState, useEffect } from 'react';
import './App.css';
import FlowerBloom from './components/FlowerBloom';
import Letter from './components/Letter';

function App() {
  const [showContent, setShowContent] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hideIntro, setHideIntro] = useState(false);

  useEffect(() => {
    const transitionStart = setTimeout(() => {
      setIsTransitioning(true);
    }, 3400);

    const contentReveal = setTimeout(() => {
      setShowContent(true);
    }, 3800);

    const introHide = setTimeout(() => {
      setHideIntro(true);
    }, 4700);

    return () => {
      clearTimeout(transitionStart);
      clearTimeout(contentReveal);
      clearTimeout(introHide);
    };
  }, []);

  return (
    <div className="App">
      {!hideIntro && (
        <div className={`intro-layer ${isTransitioning ? 'fade-out' : ''}`}>
          <FlowerBloom />
        </div>
      )}

      <div className={`content-layer ${showContent ? 'visible' : ''}`}>
        <div className="congratulations-overlay">
          <div className="congratulations-card">
            <p className="congratulations-kicker">Class of 2026</p>
            <h1 className="congratulations-text">Congratulations, my Khecel! 🎓</h1>
            <p className="congratulations-subtext">You did it!! I’m so proud of you.</p>
          </div>
        </div>

        <div className="letter-container">
          <Letter />
        </div>
      </div>
    </div>
  );
}

export default App;
