import React, { useState } from 'react';
import QuestionPage from '@/components/pages/QuestionPage';
import SadPage from '@/components/pages/SadPage';
import JoyPage from '@/components/pages/JoyPage';
import TheOnePage from '@/components/pages/TheOnePage';
import AdmirationPage from '@/components/pages/AdmirationPage';
import EffectPage from '@/components/pages/EffectPage';
import UsPage from '@/components/pages/UsPage';
import LoveLetterPage from '@/components/pages/LoveLetterPage';
import Footer from '@/components/Footer';

type Page = 'question' | 'sad' | 'joy' | 'theOne' | 'admiration' | 'effect' | 'us' | 'loveLetter';

const Index: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('question');

  const handleYes = () => setCurrentPage('joy');
  const handleNo = () => setCurrentPage('sad');
  const handleGoBack = () => setCurrentPage('question');
  
  const navigateTo = (page: Page) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setCurrentPage(page), 100);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'question':
        return <QuestionPage onYes={handleYes} onNo={handleNo} />;
      case 'sad':
        return <SadPage onGoBack={handleGoBack} />;
      case 'joy':
        return <JoyPage onContinue={() => navigateTo('theOne')} />;
      case 'theOne':
        return <TheOnePage onContinue={() => navigateTo('admiration')} />;
      case 'admiration':
        return <AdmirationPage onContinue={() => navigateTo('effect')} />;
      case 'effect':
        return <EffectPage onContinue={() => navigateTo('us')} />;
      case 'us':
        return <UsPage onContinue={() => navigateTo('loveLetter')} />;
      case 'loveLetter':
        return <LoveLetterPage />;
      default:
        return <QuestionPage onYes={handleYes} onNo={handleNo} />;
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <div 
        key={currentPage}
        className="animate-fade-in-up"
      >
        {renderPage()}
      </div>
      <Footer />
    </div>
  );
};

export default Index;
