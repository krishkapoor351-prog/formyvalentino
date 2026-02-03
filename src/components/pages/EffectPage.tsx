import React from 'react';
import Mascot from '../Mascot';
import FloatingHearts from '../FloatingHearts';

interface EffectPageProps {
  onContinue: () => void;
}

const EffectPage: React.FC<EffectPageProps> = ({ onContinue }) => {
  return (
    <div className="page-container">
      <FloatingHearts count={10} />
      
      <div className="relative z-10 letter-container">
        <Mascot mood="proud" size="md" className="mb-6 sm:mb-8 mx-auto animate-fade-in-up" />
        
        <div className="stagger-fade-in space-y-4 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-semibold text-foreground">
            How You Affect Me 💗
          </h2>
          
          <p className="poetic-text pt-2 sm:pt-4">
            You have this effect on me
            <br />
            that I didn't plan for.
          </p>
          
          <div className="space-y-2 sm:space-y-3 pt-2 sm:pt-4">
            <p className="text-base sm:text-lg text-foreground/85">
              You make it really hard for me to stay calm.
            </p>
            <p className="text-base sm:text-lg text-foreground/85">
              You make me smile at my phone.
            </p>
            <p className="text-base sm:text-lg text-foreground/85">
              You make normal moments feel exciting.
            </p>
          </div>
          
          <p className="poetic-text pt-4 sm:pt-6 font-medium">
            I don't have a "type" anymore.
            <br />
            I just… have <span className="text-primary">you</span>.
          </p>
          
          <p className="text-lg sm:text-xl text-foreground pt-2 sm:pt-4">
            And honestly?
            <br />
            I'm completely okay with that.
          </p>
        </div>
        
        <button
          onClick={onContinue}
          className="romantic-button mt-8 sm:mt-10 animate-fade-in-up"
          style={{ animationDelay: '3s' }}
        >
          Keep going 🌙
        </button>
      </div>
    </div>
  );
};

export default EffectPage;
