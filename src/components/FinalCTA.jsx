import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function FinalCTA({ onContactClick }) {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden py-20 bg-navy-950 border-t border-white/10">
      {/* Background Image Banner */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/cta-infrastructure.jpg"
          alt="Infrastructure Project Banner"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75"
          loading="lazy"
        />
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-950/70" />
        <div className="absolute inset-0 bg-blueprint-grid opacity-20" />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <ScrollReveal direction="up" distance={20}>
          <span className="inline-flex items-center space-x-2 font-mono text-xs text-amber-500 bg-navy-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-500/30 uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Katihar, Bihar • Works Contracts</span>
          </span>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Have an Infrastructure Project in Mind?
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <p className="text-base sm:text-lg text-concrete-300 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how Topline Infra-Projects can help turn your project requirements into dependable execution.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <div className="pt-4">
            <button
              onClick={onContactClick}
              className="inline-flex items-center space-x-3 px-8 py-4 rounded-lg bg-amber-500 hover:bg-amber-600 text-navy-950 font-extrabold text-sm uppercase tracking-wider transition-all duration-300 shadow-2xl shadow-amber-500/30 hover:scale-105 active:scale-95"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
