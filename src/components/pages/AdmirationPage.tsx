import React from 'react';
import FloatingHearts from '../FloatingHearts';

interface AdmirationPageProps {
  onContinue: () => void;
}

const AdmirationPage: React.FC<AdmirationPageProps> = ({ onContinue }) => {
  return (
    <div className="page-container py-12 sm:py-20">
      <FloatingHearts count={6} />
      
      <div className="relative z-10 letter-container max-w-3xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-semibold text-foreground mb-8 sm:mb-12 animate-fade-in-up">
          Admiration Letter 💐
        </h2>
        
        <div className="stagger-fade-in space-y-5 sm:space-y-8 text-left">
          <p className="letter-text">
            I admire you in ways that are hard to explain,
            <br />
            because it's not just one thing.
          </p>
          
          <p className="letter-text">
            I admire the way you talk —
            <br />
            how your words feel honest and real.
            <br />
            I admire the way you think —
            <br />
            how your mind carries depth and softness at the same time.
          </p>
          
          <p className="letter-text">
            I admire your presence.
            <br />
            The way you exist without trying to impress anyone.
            <br />
            The way you make moments feel fuller just by being there.
          </p>
          
          <p className="letter-text">
            I admire your strength,
            <br />
            even on days you don't see it yourself.
            <br />
            I admire your vulnerability,
            <br />
            because it shows how deeply you feel.
          </p>
          
          <p className="letter-text">
            You're not perfect —
            <br />
            and that's exactly what makes you <span className="font-medium not-italic">incredible</span>.
          </p>
          
          <p className="letter-text pt-2 sm:pt-4">
            If admiration had a face,
            <br />
            it would look a lot like you.
            <br />
            And I'm proud to say that out loud.
          </p>
        </div>
        
        <button
          onClick={onContinue}
          className="romantic-button mt-8 sm:mt-12 animate-fade-in-up"
          style={{ animationDelay: '4s' }}
        >
          There's more 💗
        </button>
      </div>
    </div>
  );
};

export default AdmirationPage;
