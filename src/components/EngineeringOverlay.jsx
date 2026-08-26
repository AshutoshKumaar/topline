import React from 'react';

export default function EngineeringOverlay({ opacity = "opacity-20", className = "" }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${opacity} ${className}`}>
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-blueprint-grid bg-repeat" />
      
      {/* Blueprint Accent Lines */}
      <svg className="absolute w-full h-full inset-0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-dots" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="#FF6B00" fillOpacity="0.15" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-dots)" />
        
        {/* Subtle crosshair markers */}
        <g stroke="#FF6B00" strokeWidth="0.5" strokeOpacity="0.25">
          <line x1="5%" y1="10%" x2="5%" y2="15%" />
          <line x1="4%" y1="12.5%" x2="6%" y2="12.5%" />
          
          <line x1="95%" y1="10%" x2="95%" y2="15%" />
          <line x1="94%" y1="12.5%" x2="96%" y2="12.5%" />

          <line x1="95%" y1="85%" x2="95%" y2="90%" />
          <line x1="94%" y1="87.5%" x2="96%" y2="87.5%" />
        </g>
      </svg>
    </div>
  );
}
