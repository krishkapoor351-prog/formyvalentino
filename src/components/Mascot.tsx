import React from 'react';

type MascotMood = 'nervous' | 'sad' | 'joy' | 'proud' | 'love';

interface MascotProps {
  mood: MascotMood;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Mascot: React.FC<MascotProps> = ({ mood, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-12 h-12 sm:w-16 sm:h-16',
    md: 'w-20 h-20 sm:w-24 sm:h-24',
    lg: 'w-24 h-24 sm:w-32 sm:h-32',
  };

  const getMascotContent = () => {
    switch (mood) {
      case 'nervous':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Body - heart shape */}
            <path
              d="M50 85 C20 60, 10 40, 25 25 C35 15, 50 20, 50 35 C50 20, 65 15, 75 25 C90 40, 80 60, 50 85Z"
              fill="hsl(345, 82%, 67%)"
              className="animate-breathe"
            />
            {/* Eyes - nervous */}
            <ellipse cx="38" cy="45" rx="4" ry="5" fill="white" />
            <ellipse cx="62" cy="45" rx="4" ry="5" fill="white" />
            <circle cx="39" cy="46" r="2" fill="#2E2E2E" />
            <circle cx="63" cy="46" r="2" fill="#2E2E2E" />
            {/* Nervous sweat drop */}
            <ellipse cx="72" cy="38" rx="3" ry="5" fill="hsl(200, 80%, 80%)" opacity="0.8" />
            {/* Nervous mouth */}
            <path d="M42 60 Q50 58, 58 60" stroke="#2E2E2E" strokeWidth="2" fill="none" />
            {/* Blush */}
            <circle cx="32" cy="55" r="5" fill="hsl(345, 60%, 75%)" opacity="0.6" />
            <circle cx="68" cy="55" r="5" fill="hsl(345, 60%, 75%)" opacity="0.6" />
          </svg>
        );
      case 'sad':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Body - droopy heart */}
            <path
              d="M50 85 C20 60, 10 40, 25 25 C35 15, 50 20, 50 35 C50 20, 65 15, 75 25 C90 40, 80 60, 50 85Z"
              fill="hsl(345, 60%, 65%)"
            />
            {/* Sad eyes */}
            <ellipse cx="38" cy="48" rx="4" ry="4" fill="white" />
            <ellipse cx="62" cy="48" rx="4" ry="4" fill="white" />
            <circle cx="38" cy="49" r="2" fill="#2E2E2E" />
            <circle cx="62" cy="49" r="2" fill="#2E2E2E" />
            {/* Tear */}
            <ellipse cx="40" cy="58" rx="2" ry="4" fill="hsl(200, 80%, 75%)" opacity="0.8">
              <animate attributeName="cy" values="58;65;58" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="2s" repeatCount="indefinite" />
            </ellipse>
            {/* Sad mouth */}
            <path d="M42 65 Q50 60, 58 65" stroke="#2E2E2E" strokeWidth="2" fill="none" />
            {/* Small broken heart piece */}
            <path d="M75 70 L80 75 L77 80 L72 75Z" fill="hsl(345, 40%, 55%)" />
          </svg>
        );
      case 'joy':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Body - bouncy heart */}
            <path
              d="M50 85 C20 60, 10 40, 25 25 C35 15, 50 20, 50 35 C50 20, 65 15, 75 25 C90 40, 80 60, 50 85Z"
              fill="hsl(345, 85%, 65%)"
              className="animate-bounce-soft"
            />
            {/* Happy eyes - closed arcs */}
            <path d="M32 45 Q38 40, 44 45" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M56 45 Q62 40, 68 45" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Big smile */}
            <path d="M38 55 Q50 70, 62 55" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="30" cy="52" r="6" fill="hsl(345, 60%, 75%)" opacity="0.7" />
            <circle cx="70" cy="52" r="6" fill="hsl(345, 60%, 75%)" opacity="0.7" />
            {/* Sparkles */}
            <path d="M20 30 L22 25 L24 30 L29 28 L24 30 L22 35 L20 30 L15 28Z" fill="hsl(45, 100%, 60%)" />
            <path d="M76 25 L78 20 L80 25 L85 23 L80 25 L78 30 L76 25 L71 23Z" fill="hsl(45, 100%, 60%)" />
          </svg>
        );
      case 'proud':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Body */}
            <path
              d="M50 85 C20 60, 10 40, 25 25 C35 15, 50 20, 50 35 C50 20, 65 15, 75 25 C90 40, 80 60, 50 85Z"
              fill="hsl(345, 82%, 67%)"
              className="animate-pulse-soft"
            />
            {/* Confident eyes */}
            <ellipse cx="38" cy="45" rx="5" ry="5" fill="white" />
            <ellipse cx="62" cy="45" rx="5" ry="5" fill="white" />
            <circle cx="39" cy="45" r="2.5" fill="#2E2E2E" />
            <circle cx="63" cy="45" r="2.5" fill="#2E2E2E" />
            {/* Eye shine */}
            <circle cx="40" cy="43" r="1" fill="white" />
            <circle cx="64" cy="43" r="1" fill="white" />
            {/* Confident smile */}
            <path d="M40 58 Q50 68, 60 58" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Slight blush */}
            <circle cx="30" cy="52" r="5" fill="hsl(345, 60%, 75%)" opacity="0.5" />
            <circle cx="70" cy="52" r="5" fill="hsl(345, 60%, 75%)" opacity="0.5" />
          </svg>
        );
      case 'love':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Body - glowing heart */}
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M50 85 C20 60, 10 40, 25 25 C35 15, 50 20, 50 35 C50 20, 65 15, 75 25 C90 40, 80 60, 50 85Z"
              fill="hsl(345, 85%, 65%)"
              filter="url(#glow)"
              className="animate-pulse-soft"
            />
            {/* Loving eyes - heart shaped */}
            <path d="M35 45 C32 42, 28 42, 28 46 C28 50, 35 54, 35 54 C35 54, 42 50, 42 46 C42 42, 38 42, 35 45Z" fill="#2E2E2E" />
            <path d="M65 45 C62 42, 58 42, 58 46 C58 50, 65 54, 65 54 C65 54, 72 50, 72 46 C72 42, 68 42, 65 45Z" fill="#2E2E2E" />
            {/* Dreamy smile */}
            <path d="M40 60 Q50 70, 60 60" stroke="#2E2E2E" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Heavy blush */}
            <circle cx="28" cy="55" r="7" fill="hsl(345, 60%, 75%)" opacity="0.7" />
            <circle cx="72" cy="55" r="7" fill="hsl(345, 60%, 75%)" opacity="0.7" />
            {/* Small hearts floating */}
            <g className="animate-float-heart">
              <path d="M15 35 C13 33, 10 33, 10 36 C10 39, 15 42, 15 42 C15 42, 20 39, 20 36 C20 33, 17 33, 15 35Z" fill="hsl(345, 80%, 70%)" />
            </g>
            <g className="animate-float-heart" style={{ animationDelay: '0.5s' }}>
              <path d="M85 30 C83 28, 80 28, 80 31 C80 34, 85 37, 85 37 C85 37, 90 34, 90 31 C90 28, 87 28, 85 30Z" fill="hsl(345, 80%, 70%)" />
            </g>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      {getMascotContent()}
    </div>
  );
};

export default Mascot;
