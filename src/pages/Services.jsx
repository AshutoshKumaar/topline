import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, ChevronRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import EngineeringOverlay from '../components/EngineeringOverlay';
import FinalCTA from '../components/FinalCTA';
import { servicesData } from '../data/services';

export default function Services({ setActivePage, selectedService }) {
  return (
    <div className="bg-navy-950 text-concrete-100 min-h-screen pt-24 overflow-x-hidden">
      
      {/* Header Banner */}
      <section className="relative py-20 bg-navy-900 border-b border-white/10 overflow-hidden">
        <EngineeringOverlay opacity="opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-4">
          <ScrollReveal direction="up">
            <span className="font-mono text-xs text-amber-500 tracking-ultra uppercase block">
              Infrastructure &amp; Civil Capabilities
            </span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
              Our Expertise
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="text-base sm:text-xl text-concrete-300">
              Built around engineering discipline, execution precision, and structural reliability.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services List with Alternating Left/Right Layouts */}
      <section className="py-24 bg-navy-950 relative space-y-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {servicesData.map((svc, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={svc.id}
                id={svc.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center py-16 border-b border-white/10 ${
                  idx === servicesData.length - 1 ? 'border-b-0' : ''
                }`}
              >
                
                {/* Image Col */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ScrollReveal direction={isEven ? 'right' : 'left'}>
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                      <img
                        src={svc.image}
                        alt={svc.title}
                        className="w-full h-[380px] sm:h-[450px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                      
                      <div className="absolute top-6 left-6 font-mono text-xs text-amber-500 bg-navy-950/90 backdrop-blur-md px-3.5 py-1.5 rounded border border-amber-500/30 uppercase tracking-widest">
                        SERVICE {svc.number}
                      </div>
                    </div>
                  </ScrollReveal>
                </div>

                {/* Content Col */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <ScrollReveal direction="up">
                    <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
                      {svc.subtitle}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
                      {svc.title}
                    </h2>
                  </ScrollReveal>

                  <ScrollReveal direction="up" delay={0.1}>
                    <p className="text-base text-concrete-300 leading-relaxed">
                      {svc.fullDescription}
                    </p>
                  </ScrollReveal>

                  {/* Feature Checklist */}
                  <ScrollReveal direction="up" delay={0.2}>
                    <div className="space-y-3 pt-2">
                      <h4 className="font-mono text-xs text-amber-500 uppercase tracking-wider">Key Focus Points:</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {svc.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start space-x-2 text-xs text-concrete-300">
                            <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction="up" delay={0.3}>
                    <button
                      onClick={() => setActivePage('contact')}
                      className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-navy-900 hover:bg-amber-500 text-white hover:text-navy-950 border border-white/10 hover:border-amber-500 font-extrabold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg"
                    >
                      <span>Inquire About {svc.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </ScrollReveal>

                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA onContactClick={() => setActivePage('contact')} />

    </div>
  );
}
