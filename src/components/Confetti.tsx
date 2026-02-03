import React from 'react';

interface ConfettiProps {
  count?: number;
}

const Confetti: React.FC<ConfettiProps> = ({ count = 50 }) => {
  const colors = [
    'hsl(345, 82%, 67%)',
    'hsl(345, 60%, 75%)',
    'hsl(45, 100%, 60%)',
    'hsl(350, 100%, 85%)',
    'hsl(320, 70%, 75%)',
  ];

  const pieces = Array.from({ length: count }, (_, i) => {
    const left = Math.random() * 100;
    const delay = Math.random() * 3;
    const duration = Math.random() * 3 + 3;
    const size = Math.random() * 8 + 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = Math.random() > 0.5 ? 'rounded-full' : 'rounded-sm';

    return (
      <div
        key={i}
        className={`absolute ${shape} animate-confetti`}
        style={{
          left: `${left}%`,
          top: '-20px',
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: color,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        }}
      />
    );
  });

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
      {pieces}
    </div>
  );
};

export default Confetti;
