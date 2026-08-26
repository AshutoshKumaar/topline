import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServiceCard({ service, onSelect }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-navy-900 border border-white/10 hover:border-amber-500/50 rounded-xl overflow-hidden shadow-xl flex flex-col justify-between transition-all duration-500 cursor-pointer"
      onClick={() => onSelect && onSelect(service)}
    >
      {/* Background Image Container with Zoom */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          loading="lazy"
        />
        
        {/* Gradient overlays for contrast & atmospheric depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />
        
        {/* Service Number Badge */}
        <div className="absolute top-4 left-4 font-mono text-xs text-amber-500 bg-navy-950/80 backdrop-blur-md px-3 py-1 rounded border border-amber-500/30 tracking-widest uppercase">
          SERVICE {service.number}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between -mt-12 relative z-10">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-amber-500 transition-colors mb-2">
            {service.title}
          </h3>
          
          <p className="text-xs font-mono text-amber-500/90 tracking-wide mb-3 uppercase">
            {service.subtitle}
          </p>

          <p className="text-sm text-concrete-300 leading-relaxed mb-6">
            {service.shortDescription}
          </p>

          {/* Quick Feature Bullets */}
          <ul className="space-y-2 mb-6">
            {service.features.slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex items-center space-x-2 text-xs text-concrete-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Link Row */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-white group-hover:text-amber-500 transition-colors">
          <span className="uppercase tracking-wider">Explore Capabilities</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
        </div>
      </div>

      {/* Subtle Bottom Accent Bar */}
      <div className="h-1 w-0 group-hover:w-full bg-amber-500 transition-all duration-500" />
    </motion.div>
  );
}
