import React from 'react';

const Logo = ({ size = 32 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className="brand-logo"
    >
      <defs>
        <linearGradient id="logoTheme" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#d946ef" />
        </linearGradient>
        <linearGradient id="scanBeam" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
          <stop offset="50%" stopColor="rgba(255, 255, 255, 0.9)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
        </linearGradient>
      </defs>

      {/* Apple Body */}
      <path 
        d="M50 85 C25 85 15 60 25 40 C35 25 45 28 50 35 C55 28 65 25 75 40 C85 60 75 85 50 85 Z" 
        fill="url(#logoTheme)" 
      />
            
      {/* Apple Leaf */}
      <path 
        d="M52 32 C48 20 40 18 35 25 C45 30 50 35 52 32 Z" 
        fill="#ffffff" 
        opacity="0.8" 
      />

      {/* Scanning Arc (Semi-circle) */}
      <path 
        d="M10 50 A 40 40 0 0 1 90 50" 
        fill="none" 
        stroke="url(#scanBeam)" 
        strokeWidth="6" 
        strokeDasharray="4 8"
        strokeLinecap="round"
      >
        <animateTransform 
          attributeName="transform" 
          type="translate" 
          values="0 -15; 0 15; 0 -15" 
          dur="3s" 
          repeatCount="indefinite" 
        />
      </path>

      {/* Glow dot */}
      <circle cx="50" cy="50" r="4" fill="#ffffff" opacity="0.9">
        <animate 
          attributeName="r" 
          values="3; 6; 3" 
          dur="2s" 
          repeatCount="indefinite" 
        />
        <animate 
          attributeName="opacity" 
          values="0.4; 1; 0.4" 
          dur="2s" 
          repeatCount="indefinite" 
        />
      </circle>
    </svg>
  );
};

export default Logo;
