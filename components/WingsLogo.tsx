import React from 'react';

interface WingsLogoProps {
  className?: string;
}

export const WingsLogo: React.FC<WingsLogoProps> = ({ className }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      {/* Professional Neon Glow Filter */}
      <filter id="tech-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
        <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
      </filter>
      
      {/* Cyber Gradient */}
      <linearGradient id="cyberGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0ea5e9" /> {/* Sky Blue */}
        <stop offset="50%" stopColor="#8b5cf6" /> {/* Violet */}
        <stop offset="100%" stopColor="#0ea5e9" /> {/* Sky Blue Loop */}
      </linearGradient>
    </defs>

    {/* Background Depth Layer (Dark Stroke) */}
    <path 
      d="M15 30 L 35 80 L 50 45 L 65 80 L 85 30" 
      stroke="#020617" 
      strokeWidth="12" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />

    {/* Glow Layer (Blurred) */}
    <path 
      d="M15 30 L 35 80 L 50 45 L 65 80 L 85 30" 
      stroke="url(#cyberGradient)" 
      strokeWidth="6" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      filter="url(#tech-glow)"
      opacity="0.6"
    />

    {/* Main Core Layer (Sharp) */}
    <path 
      d="M15 30 L 35 80 L 50 45 L 65 80 L 85 30" 
      stroke="url(#cyberGradient)" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className="drop-shadow-lg"
    />

    {/* High-Tech Highlight (White Core) */}
    <path 
      d="M15 30 L 35 80 L 50 45 L 65 80 L 85 30" 
      stroke="white" 
      strokeWidth="1" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      opacity="0.8"
    />

    {/* Tech Nodes (Vertices) - Stable, no falling artifacts */}
    <circle cx="15" cy="30" r="3" fill="#fff" className="animate-[pulse_3s_ease-in-out_infinite]" />
    <circle cx="50" cy="45" r="3" fill="#fff" className="animate-[pulse_3s_ease-in-out_infinite]" style={{animationDelay: '0.5s'}} />
    <circle cx="85" cy="30" r="3" fill="#fff" className="animate-[pulse_3s_ease-in-out_infinite]" style={{animationDelay: '1s'}} />

    {/* Bottom Anchors */}
    <circle cx="35" cy="80" r="2" fill="#0ea5e9" />
    <circle cx="65" cy="80" r="2" fill="#8b5cf6" />
  </svg>
);