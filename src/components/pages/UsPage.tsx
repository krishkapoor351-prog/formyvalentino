import React from 'react';
import FloatingHearts from '../FloatingHearts';

interface UsPageProps {
  onContinue: () => void;
}

const UsPage: React.FC<UsPageProps> = ({ onContinue }) => {
  return (
    <div className="page-container">
      <FloatingHearts count={8} />
      
      <div className="relative z-10 letter-container">
        <div className="stagger-fade-in space-y-4 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-semibold text-foreground">
            Us 🌙
          </h2>
          
          <p className="poetic-text pt-2 sm:pt-4">
            I don't want to rush the future.
            <br />
            I don't need grand promises.
          </p>
          
          <p className="text-lg sm:text-xl md:text-2xl font-medium text-foreground pt-2 sm:pt-4">
            I just know that right now,
            <br />
            <span className="text-primary">choosing you feels easy.</span>
          </p>
          
          <div className="pt-4 sm:pt-6 space-y-2 sm:space-y-3">
            <p className="text-base sm:text-lg text-foreground/85">I want the laughs.</p>
            <p className="text-base sm:text-lg text-foreground/85">The talks.</p>
            <p className="text-base sm:text-lg text-foreground/85">The random moments.</p>
          </div>
          
          <p className="text-xl sm:text-2xl md:text-3xl font-heading font-semibold text-foreground pt-4 sm:pt-6">
            I want <span className="text-gradient-heart">us</span>.
          </p>
          
          <p className="poetic-text">
            And I want it because I choose it —
            <br />
            <span className="font-medium">every single time.</span>
          </p>
        </div>
        
        <button
          onClick={onContinue}
          className="romantic-button mt-8 sm:mt-10 animate-fade-in-up"
          style={{ animationDelay: '3s' }}
        >
          One more thing 💌
        </button>
      </div>
    </div>
  );
};

export default UsPage;
