import React from 'react';
import { ArrowUpRight, MapPin, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, onSelect, className = "" }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
      className={`group relative bg-navy-900 border border-white/10 hover:border-amber-500/50 rounded-xl overflow-hidden shadow-2xl transition-all duration-500 cursor-pointer ${className}`}
      onClick={() => onSelect && onSelect(project)}
    >
      {/* Image Container */}
      <div className="relative w-full h-72 sm:h-80 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-[10px] text-white bg-navy-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 uppercase tracking-widest">
            {project.category}
          </span>
          <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 backdrop-blur-md px-2.5 py-1 rounded border border-amber-500/30 uppercase tracking-widest flex items-center space-x-1">
            <Eye className="w-3 h-3" />
            <span>{project.badge}</span>
          </span>
        </div>

        {/* Floating Content Card at Bottom */}
        <div className="absolute bottom-0 inset-x-0 p-6 transform group-hover:-translate-y-1 transition-transform duration-400">
          <div className="flex items-center space-x-2 text-xs font-mono text-amber-500 mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{project.location}</span>
          </div>

          <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-500 transition-colors mb-2">
            {project.title}
          </h3>

          <p className="text-xs text-concrete-300 line-clamp-2 leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Specs tags */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
            {project.specs.map((spec, idx) => (
              <span
                key={idx}
                className="font-mono text-[9px] text-concrete-400 bg-white/5 px-2 py-0.5 rounded border border-white/5"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Arrow Button Top Right Hover Reveal */}
        <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-amber-500 text-navy-950 flex items-center justify-center transform opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
}
