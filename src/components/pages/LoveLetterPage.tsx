import React from 'react';
import Mascot from '../Mascot';
import FloatingHearts from '../FloatingHearts';

const LoveLetterPage: React.FC = () => {
  return (
    <div className="page-container py-12 sm:py-20 pb-24 sm:pb-32">
      <FloatingHearts count={15} />
      
      <div className="relative z-10 letter-container max-w-3xl">
        <Mascot mood="love" size="lg" className="mb-6 sm:mb-8 mx-auto animate-fade-in-up" />
        
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-semibold text-foreground mb-8 sm:mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Love Letter 💌
        </h2>
        
        <div className="stagger-fade-in space-y-4 sm:space-y-6 text-left">
          <p className="letter-text">
            Hey you,
          </p>
          
          <p className="letter-text">
            I've been thinking about how to say this properly,
            <br />
            and I realized there's no perfect way —
            <br />
            only an honest one.
          </p>
          
          <p className="letter-text pt-2 sm:pt-4">
            In a world full of noise,
            <br />
            <span className="font-medium not-italic text-primary">you feel like clarity.</span>
          </p>
          
          <p className="letter-text">
            Talking to you feels natural.
            <br />
            Being with you feels comforting.
            <br />
            And caring about you feels effortless.
          </p>
          
          <p className="letter-text pt-2 sm:pt-4">
            You didn't just walk into my life —
            <br />
            you made a place in it.
          </p>
          
          <p className="letter-text">
            I don't love loudly.
            <br />
            I love intentionally.
            <br />
            And what I feel for you is exactly that —
            <br />
            <span className="font-medium not-italic">intentional, steady, and real.</span>
          </p>
          
          <p className="letter-text pt-4 sm:pt-6">
            So today, on Valentine's Day,
            <br />
            I'm not just asking you to be my Valentine.
          </p>
          
          <p className="letter-text font-medium not-italic text-foreground">
            I'm telling you —
            <br />
            <span className="text-primary">you're the one I choose,</span>
            <br />
            and I'm really happy it's you. ❤️
          </p>
        </div>
        
        <div className="mt-10 sm:mt-16 animate-fade-in-up" style={{ animationDelay: '5s' }}>
          <p className="text-2xl sm:text-4xl md:text-5xl font-heading font-bold text-gradient-heart animate-pulse-soft">
            Happy Valentine's Day 💘
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoveLetterPage;
