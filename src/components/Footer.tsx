import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 py-2 sm:py-4 text-center z-50 bg-gradient-to-t from-background/80 to-transparent">
      <p className="text-xs sm:text-sm text-muted-foreground font-light">
        Made with love,
        <br />
        just for you 🤍
      </p>
    </footer>
  );
};

export default Footer;
