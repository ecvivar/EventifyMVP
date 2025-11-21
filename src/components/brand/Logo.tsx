import React from 'react';
interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}
export function Logo({
  size = 'md',
  showText = true,
  className = ''
}: LogoProps) {
  const sizes = {
    sm: {
      icon: 'w-8 h-8',
      text: 'text-lg'
    },
    md: {
      icon: 'w-10 h-10',
      text: 'text-xl'
    },
    lg: {
      icon: 'w-14 h-14',
      text: 'text-3xl'
    }
  };
  return <div className={`flex items-center gap-3 ${className}`}>
      {/* Flowing curves icon - Sales → Procurement → Execution */}
      <div className={`${sizes[size].icon} relative`}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background circle */}
          <circle cx="50" cy="50" r="48" fill="url(#gradient)" opacity="0.1" />

          {/* Three flowing curves */}
          {/* Sales curve (cyan) */}
          <path d="M 30 35 Q 40 25, 50 35 T 70 35" stroke="#0891B2" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* Procurement curve (amber) */}
          <path d="M 25 50 Q 35 40, 50 50 T 75 50" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* Execution curve (purple) */}
          <path d="M 30 65 Q 40 55, 50 65 T 70 65" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0891B2" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {showText && <div>
          <h1 className={`font-bold text-gray-900 ${sizes[size].text} leading-none`}>
            Eventify
          </h1>
          <p className="text-xs text-gray-500 font-medium">Flow ERP</p>
        </div>}
    </div>;
}