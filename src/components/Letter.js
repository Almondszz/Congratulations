import React, { useState, useEffect } from 'react';
import '../styles/Letter.css';

const LETTER_CONTENT = `Dear My Love,

I've been meaning to write you this letter for a while now, and with your graduation day finally here, I couldn't think of a better time to put my feelings into words.

Watching you reach this moment has been something special. Not just because you graduated, but because I've seen the reasons behind it, the sacrifices you've made to get here, and the dedication you've shown, the stress, the doubts you never fully showed, the moments where you kept on going when it was hard. You didn't just make it here, you've earned every part of it.

I'm so proud of you, for everything you've achieved for the last 4 years, and the experiences you've had that helped you grow into the incredible person you are today. Strong, patient and still full of kindness despite everything. You inspire me more than you realize.

This isn't just an ending, it's a start if a life thats waiting for you. I know that whatever path it may be, you're going to do it amazingly. 

Thank you for letting me be part of your journey, and for letting me be part of the next ones too. I can't wait to see what the future holds, and im so excited to be by your side for it all.

Always remember that I'll always be here, supporting you, believing in you, and reminding you of how great you are, even on the days when you might forget it yourself.

Congratulations, my Khecel!. You did it. I love you so much, and I'm so proud of you.

Forever yours,
Your devoted hubby`;

const Letter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [typingComplete, setTypingComplete] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let currentIndex = 0;
    const typingSpeed = 20;

    const typeInterval = setInterval(() => {
      if (currentIndex < LETTER_CONTENT.length) {
        setDisplayedText(LETTER_CONTENT.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setTypingComplete(true);
        clearInterval(typeInterval);
      }
    }, typingSpeed);

    return () => clearInterval(typeInterval);
  }, [isOpen]);

  const handleEnvelopeClick = () => {
    if (isOpen || isOpening) {
      return;
    }

    setIsOpening(true);
    setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
      setDisplayedText('');
      setTypingComplete(false);
    }, 900);
  };

  const handleClose = () => {
    setIsOpen(false);
    setDisplayedText('');
    setTypingComplete(false);
  };

  return (
    <div className="letter-wrapper">
      {!isOpen ? (
        <div className="envelope-section">
          <div className="surprise-confetti" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, index) => (
              <span key={index} className={`confetti-dot confetti-${index + 1}`} />
            ))}
          </div>
          <div className={`envelope ${isOpening ? 'opening' : ''}`} onClick={handleEnvelopeClick}>
            <div className="envelope-front">
              <div className="surprise-glow" />
              <div className="envelope-corner corner-left" />
              <div className="envelope-corner corner-right" />
              <div className="seal-shadow" />
              <div className="wax-seal">🎓</div>
              <div className="letter-stamp">💌</div>
            </div>
            <div className="envelope-flap"></div>
            <div className="envelope-letter-sheet">
              <p>✨ surprise letter ✨</p>
            </div>
          </div>
          <div className="instruction-text">click me</div>
        </div>
      ) : (
        <div className="letter-content-wrapper">
          <button className="close-button" onClick={handleClose}>✕</button>
          <div className="letter-paper">
            <div className="flower-decoration top-left">🌸</div>
            <div className="flower-decoration top-right">🌹</div>
            <div className="flower-decoration bottom-left">🌺</div>
            <div className="flower-decoration bottom-right">🌼</div>

            <div className="letter-text">
              {displayedText.split('\n').map((line, index) => (
                <div key={index} className="letter-line">
                  {line || '\u00A0'}
                </div>
              ))}
              {!typingComplete && <span className="cursor">|</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Letter;
