import React from 'react';
import { MapPin, Navigation, Compass, Radio } from 'lucide-react';

export default function StylizedMap() {
  return (
    <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-navy-900 border border-white/10 shadow-2xl flex flex-col justify-between p-6">
      {/* SVG Map Grid Background */}
      <div className="absolute inset-0 bg-blueprint-grid bg-repeat opacity-30" />

      {/* Stylized Topographic / GPS Coordinate Overlay */}
      <svg className="absolute inset-0 w-full h-full stroke-white/10 fill-none" xmlns="http://www.w3.org/2000/svg">
        {/* Concentric Coordinate Rings around Katihar Node */}
        <circle cx="50%" cy="50%" r="60" stroke="#FF6B00" strokeOpacity="0.2" strokeDasharray="4 4" />
        <circle cx="50%" cy="50%" r="120" stroke="#FF6B00" strokeOpacity="0.1" strokeDasharray="2 6" />
        
        {/* Connecting Vector Lines */}
        <line x1="10%" y1="30%" x2="50%" y2="50%" stroke="#FF6B00" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="90%" y1="20%" x2="50%" y2="50%" stroke="#FF6B00" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="70%" y1="85%" x2="50%" y2="50%" stroke="#FF6B00" strokeOpacity="0.2" strokeWidth="1" />
      </svg>

      {/* Map Header Status */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center space-x-2 bg-navy-950/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 text-xs font-mono">
          <Radio className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          <span className="text-white">HEADQUARTERS NODE</span>
        </div>

        <div className="flex items-center space-x-2 text-concrete-400 font-mono text-[10px]">
          <Compass className="w-4 h-4 text-amber-500" />
          <span>25.5414° N, 87.5701° E</span>
        </div>
      </div>

      {/* Central Pulsing Geographic Pin for Katihar */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
        <div className="relative flex items-center justify-center">
          {/* Animated pulse ring */}
          <div className="absolute w-20 h-20 rounded-full bg-amber-500/20 animate-ping" />
          <div className="absolute w-12 h-12 rounded-full bg-amber-500/30 border border-amber-500/50" />
          <div className="w-10 h-10 rounded-full bg-amber-500 text-navy-950 flex items-center justify-center shadow-lg shadow-amber-500/40 relative z-10">
            <MapPin className="w-6 h-6" />
          </div>
        </div>

        <div className="mt-4 bg-navy-950/90 backdrop-blur-md px-4 py-2 rounded-lg border border-amber-500/40 shadow-xl">
          <h4 className="font-display font-bold text-white text-base">Katihar, Bihar</h4>
          <p className="font-mono text-[10px] text-amber-400 tracking-wider uppercase">
            Base of Operations • India
          </p>
        </div>
      </div>

      {/* Map Footer Bar */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-concrete-400 border-t border-white/10 pt-3">
        <div className="flex items-center space-x-1">
          <Navigation className="w-3 h-3 text-amber-500" />
          <span>EASTERN INDIA INFRASTRUCTURE HUB</span>
        </div>
        <span>OPERATIONAL BASE</span>
      </div>
    </div>
  );
}
