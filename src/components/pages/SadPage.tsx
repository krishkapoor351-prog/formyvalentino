import React from 'react';
import Mascot from '../Mascot';
import Drizzle from '../Drizzle';

interface SadPageProps {
  onGoBack: () => void;
}

const SadPage: React.FC<SadPageProps> = ({ onGoBack }) => {
  return (
    <div className="page-container bg-gradient-to-b from-background to-muted/50">
      <Drizzle count={25} />
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto px-2">
        <Mascot mood="sad" size="lg" className="mb-6 sm:mb-8 animate-fade-in-up" />
        
        <div className="stagger-fade-in space-y-3 sm:space-y-4 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-semibold text-foreground">
            Oh no…
          </h2>
          
          <p className="poetic-text">
            That wasn't the answer my heart practiced for.
          </p>
          
          <div className="pt-3 sm:pt-4 space-y-2 sm:space-y-3">
            <p className="text-base sm:text-lg text-foreground/80">I had hope.</p>
            <p className="text-base sm:text-lg text-foreground/80">I had butterflies.</p>
            <p className="text-base sm:text-lg text-foreground/80">I even had a smile ready.</p>
          </div>
          
          <div className="pt-4 sm:pt-6 space-y-2 sm:space-y-3">
            <p className="poetic-text italic">
              If this were a movie,
              <br />
              this is the part where I say —
            </p>
            <p className="text-lg sm:text-xl font-medium text-primary">
              "ghar aa jao kya?"
            </p>
          </div>
          
          <p className="pt-3 sm:pt-4 poetic-text">
            Because my heart is still right here,
            <br />
            waiting.
          </p>
        </div>
        
        <button
          onClick={onGoBack}
          className="romantic-button-secondary animate-fade-in-up"
          style={{ animationDelay: '2s' }}
        >
          👉 Okay fine… go back 😔
        </button>
      </div>
    </div>
  );
};

export default SadPage;
