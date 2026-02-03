import React from 'react';
import Mascot from '../Mascot';
import FloatingHearts from '../FloatingHearts';

interface QuestionPageProps {
  onYes: () => void;
  onNo: () => void;
}

const QuestionPage: React.FC<QuestionPageProps> = ({ onYes, onNo }) => {
  return (
    <div className="page-container">
      <FloatingHearts count={10} />
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto px-2 animate-fade-in-up">
        <Mascot mood="nervous" size="lg" className="mb-6 sm:mb-8" />
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-foreground mb-4 sm:mb-6 leading-tight">
          Will you be my Valentine? 💖
        </h1>
        
        <p className="poetic-text mb-8 sm:mb-10">
          Not because it's Valentine's Day…
          <br />
          but because it feels right to ask you.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8 w-full sm:w-auto">
          <button
            onClick={onYes}
            className="romantic-button text-lg sm:text-xl px-8 py-4 sm:px-10 sm:py-5"
          >
            YES 💕
          </button>
          
          <button
            onClick={onNo}
            className="romantic-button-secondary text-lg sm:text-xl px-8 py-4 sm:px-10 sm:py-5"
          >
            chal hatt 🙃
          </button>
        </div>
        
        <div className="mascot-bubble animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          "Okay… heart's on the line 😳"
        </div>
      </div>
    </div>
  );
};

export default QuestionPage;
