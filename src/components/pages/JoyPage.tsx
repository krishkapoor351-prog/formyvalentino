import React from 'react';
import Mascot from '../Mascot';
import FloatingHearts from '../FloatingHearts';
import Confetti from '../Confetti';

interface JoyPageProps {
  onContinue: () => void;
}

const JoyPage: React.FC<JoyPageProps> = ({ onContinue }) => {
  return (
    <div className="page-container">
      <FloatingHearts count={20} />
      <Confetti count={40} />
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto px-2">
        <Mascot mood="joy" size="lg" className="mb-6 sm:mb-8 animate-bounce-soft" />
        
        <div className="stagger-fade-in space-y-3 sm:space-y-4 mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-gradient-heart">
            YESS 💖
          </h1>
          
          <p className="text-xl sm:text-2xl font-medium text-foreground">
            I knew it. I really did.
          </p>
          
          <p className="poetic-text pt-2 sm:pt-4">
            You just made my heart feel ridiculously happy.
            <br />
            And I'm not even trying to hide it.
          </p>
        </div>
        
        <div className="mascot-bubble mb-6 sm:mb-8 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          "Best decision of the day."
        </div>
        
        <button
          onClick={onContinue}
          className="romantic-button animate-fade-in-up"
          style={{ animationDelay: '1.5s' }}
        >
          👉 Come with me 💞
        </button>
      </div>
    </div>
  );
};

export default JoyPage;
