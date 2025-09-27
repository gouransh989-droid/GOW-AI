
import React from 'react';

const CowIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg 
    className={`w-10 h-10 ${className}`}
    viewBox="0 0 100 100" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <g className="fill-current text-gray-800 dark:text-gray-200">
      <path d="M72,40.5c-4.4,0-8,3.6-8,8v12c0,4.4,3.6,8,8,8s8-3.6,8-8v-12C80,44.1,76.4,40.5,72,40.5z"/>
      <path d="M28,40.5c-4.4,0-8,3.6-8,8v12c0,4.4,3.6,8,8,8s8-3.6,8-8v-12C36,44.1,32.4,40.5,28,40.5z"/>
      <path d="M50,18c-17.7,0-32,14.3-32,32v2c0,13.3,10.7,24,24,24h16c13.3,0,24-10.7,24-24v-2C82,32.3,67.7,18,50,18z M58,68.5H42c-2.2,0-4-1.8-4-4s1.8-4,4-4h16c2.2,0,4,1.8,4,4S60.2,68.5,58,68.5z"/>
    </g>
    <g className="fill-current text-pink-300">
      <ellipse cx="50" cy="57.5" rx="14" ry="7"/>
    </g>
    <g className="fill-current text-gray-800 dark:text-gray-200">
        <circle cx="38" cy="40.5" r="5"/>
        <circle cx="62" cy="40.5" r="5"/>
    </g>
     <g className="fill-current text-white">
        <circle cx="39" cy="39.5" r="2"/>
        <circle cx="63" cy="39.5" r="2"/>
    </g>
  </svg>
);

export default CowIcon;
