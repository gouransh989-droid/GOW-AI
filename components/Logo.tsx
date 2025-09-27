import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <svg 
      viewBox="0 0 200 150" 
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-2xl"
    >
      {/* Head */}
      <path d="M100 10 C 40 10, 20 60, 20 90 L 20 120 C 20 140, 40 140, 50 140 L 150 140 C 160 140, 180 140, 180 120 L 180 90 C 180 60, 160 10, 100 10 Z" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="4"/>
      
      {/* Snout */}
      <ellipse cx="100" cy="115" rx="50" ry="25" fill="#FFD1DC" stroke="#4A3F35" strokeWidth="3"/>
      <path d="M85 110 C 80 120, 90 125, 100 125 C 110 125, 120 120, 115 110" fill="none" stroke="#4A3F35" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="80" cy="112" r="4" fill="#4A3F35"/>
      <circle cx="120" cy="112" r="4" fill="#4A3F35"/>
      
      {/* Eyes */}
      <circle cx="65" cy="80" r="15" fill="#4A3F35"/>
      <circle cx="135" cy="80" r="15" fill="#4A3F35"/>
      <circle cx="70" cy="75" r="5" fill="white"/>
      <circle cx="140" cy="75" r="5" fill="white"/>

      {/* Horns */}
      <path d="M50 40 C 30 20, 30 0, 60 20 C 70 30, 60 40, 50 40 Z" fill="#D2B48C" stroke="#4A3F35" strokeWidth="3"/>
      <path d="M150 40 C 170 20, 170 0, 140 20 C 130 30, 140 40, 150 40 Z" fill="#D2B48C" stroke="#4A3F35" strokeWidth="3"/>

      {/* Ears */}
       <path d="M20 70 C 0 60, 0 90, 20 90" fill="#FFD1DC" stroke="#4A3F35" strokeWidth="3"/>
       <path d="M180 70 C 200 60, 200 90, 180 90" fill="#FFD1DC" stroke="#4A3F35" strokeWidth="3"/>
      
       {/* Text: Gow AI */}
       <text x="100" y="60" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="bold" textAnchor="middle" fill="#007BFF">
         Gow <tspan fill="#4A3F35">AI</tspan>
       </text>
    </svg>
    <div className="text-center mt-2">
      <h2 className="text-xl font-bold text-white tracking-widest" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.5)'}}>
        सबसे तेज़, सबसे सटीक
      </h2>
    </div>
  </div>
);

export default Logo;
