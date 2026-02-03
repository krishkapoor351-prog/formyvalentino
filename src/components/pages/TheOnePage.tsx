import React from 'react';
import FloatingHearts from '../FloatingHearts';

interface TheOnePageProps {
  onContinue: () => void;
}

const TheOnePage: React.FC<TheOnePageProps> = ({ onContinue }) => {
  return (
    <div className="page-container">
      <FloatingHearts count={8} />
      
      <div className="relative z-10 letter-container">
        <div className="stagger-fade-in space-y-4 sm:space-y-6">
          <p className="poetic-text">
            There are a lot of people in this world.
          </p>
          
          <p className="poetic-text">
            But somehow, it's <span className="font-semibold text-primary">you</span> who stands out.
          </p>
          
          <p className="poetic-text pt-2 sm:pt-4">
            You don't try to be special.
            <br />
            You just <span className="italic">are</span>.
          </p>
          
          <p className="poetic-text pt-2 sm:pt-4">
            And the more I know you,
            <br />
            the more certain I feel —
          </p>
          
          <p className="text-xl sm:text-2xl md:text-3xl font-heading font-semibold text-foreground pt-2">
            you're not just someone I like.
            <br />
            <span className="text-primary">You're the one I choose.</span>
          </p>
        </div>
        
        <button
          onClick={onContinue}
          className="romantic-button mt-8 sm:mt-12 animate-fade-in-up"
          style={{ animationDelay: '3s' }}
        >
          Continue 💐
        </button>
      </div>
    </div>
  );
};

export default TheOnePage;
