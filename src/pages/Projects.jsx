import React, { useState } from 'react';
import { Eye, MapPin, ArrowRight, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import ProjectCard from '../components/ProjectCard';
import EngineeringOverlay from '../components/EngineeringOverlay';
import FinalCTA from '../components/FinalCTA';
import { projectsData } from '../data/projects';

export default function Projects({ setActivePage, selectedProject }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(selectedProject || null);

  const filterOptions = ['All', 'Civil', 'Roads', 'Structures', 'Infrastructure'];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className="bg-navy-950 text-concrete-100 min-h-screen pt-24 overflow-x-hidden">
      
      {/* Header Banner */}
      <section className="relative py-20 bg-navy-900 border-b border-white/10 overflow-hidden">
        <EngineeringOverlay opacity="opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-4">
          <ScrollReveal direction="up">
            <span className="font-mono text-xs text-amber-500 tracking-ultra uppercase block">
              Portfolio &amp; Visualizations
            </span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
              Our Projects
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="text-base sm:text-xl text-concrete-300">
              Infrastructure built for real-world impact.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12 pb-6 border-b border-white/10">
            <div>
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block">
                Filter Category
              </span>
              <p className="text-xs text-concrete-400 font-mono mt-1">
                Showing {filteredProjects.length} Infrastructure Visualizations
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterOptions.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2.5 rounded-lg text-xs font-mono tracking-wider uppercase transition-all ${
                    activeFilter === filter
                      ? 'bg-amber-500 text-navy-950 font-bold shadow-lg shadow-amber-500/20'
                      : 'bg-navy-900 text-concrete-300 hover:text-white border border-white/10'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Asymmetric Masonry Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((proj, idx) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  className={idx % 5 === 0 ? "md:col-span-2 lg:col-span-2" : ""}
                  onSelect={(p) => setActiveModalProject(p)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Project Inspection Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-navy-900 border border-white/15 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-navy-950/80 text-white border border-white/10 hover:border-amber-500 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image */}
              <div className="relative h-72 sm:h-96">
                <img
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="font-mono text-xs text-amber-500 bg-navy-950/80 px-3 py-1 rounded border border-amber-500/30">
                    {activeModalProject.category}
                  </span>
                  <span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-3 py-1 rounded border border-amber-500/30 flex items-center space-x-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{activeModalProject.badge}</span>
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-amber-500 mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{activeModalProject.location}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeModalProject.title}
                  </h3>
                </div>

                <p className="text-sm text-concrete-300 leading-relaxed">
                  {activeModalProject.description}
                </p>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-amber-500 uppercase tracking-wider">Specifications:</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalProject.specs.map((spec, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-xs text-concrete-200 bg-navy-950 px-3 py-1.5 rounded border border-white/10"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setActiveModalProject(null);
                      setActivePage('contact');
                    }}
                    className="w-full py-3.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-lg flex items-center justify-center space-x-2"
                  >
                    <span>Discuss Similar Requirement</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final CTA */}
      <FinalCTA onContactClick={() => setActivePage('contact')} />

    </div>
  );
}
