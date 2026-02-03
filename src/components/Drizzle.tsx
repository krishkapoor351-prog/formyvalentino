import React from 'react';

interface DrizzleProps {
  count?: number;
}

const Drizzle: React.FC<DrizzleProps> = ({ count = 30 }) => {
  const drops = Array.from({ length: count }, (_, i) => {
    const left = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = Math.random() * 1 + 1.5;

    return (
      <div
        key={i}
        className="absolute w-0.5 h-4 bg-gradient-to-b from-transparent via-primary/30 to-primary/10 rounded-full animate-drizzle"
        style={{
          left: `${left}%`,
          top: '-20px',
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        }}
      />
    );
  });

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {drops}
    </div>
  );
};

export default Drizzle;
