import React from 'react';
import { ShieldCheck, Target, Award, Compass, ArrowRight, CheckCircle2, MapPin, Calendar } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import TextReveal from '../components/TextReveal';
import EngineeringOverlay from '../components/EngineeringOverlay';
import FinalCTA from '../components/FinalCTA';
import { verifiedStats } from '../data/stats';

export default function About({ setActivePage }) {
  return (
    <div className="bg-navy-950 text-concrete-100 min-h-screen pt-24 overflow-x-hidden">
      
      {/* Header Banner */}
      <section className="relative py-20 bg-navy-900 border-b border-white/10 overflow-hidden">
        <EngineeringOverlay opacity="opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-4">
          <ScrollReveal direction="up">
            <span className="font-mono text-xs text-amber-500 tracking-ultra uppercase block">
              M/s Topline Infra-Projects Pvt. Ltd.
            </span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
              About Topline
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="text-base sm:text-xl text-concrete-300">
              Building with purpose. Delivering with responsibility.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal direction="up">
                <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
                  Who We Are
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
                  Established Infrastructure &amp; Civil Works Company
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <p className="text-base text-concrete-300 leading-relaxed">
                  Incorporated in 2017, Topline Infra-Projects Private Limited is an infrastructure, civil construction, and works contract firm operating from Katihar, Bihar.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <p className="text-sm text-concrete-400 leading-relaxed">
                  We specialize in high-durability road networks, reinforced concrete structures, bridge viaducts, and regional civil engineering projects. Our focus remains centered on practical engineering, safety compliance, and disciplined milestone execution.
                </p>
              </ScrollReveal>

              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="bg-navy-900 p-4 rounded-lg border border-white/10">
                  <span className="font-mono text-xs text-amber-500 block mb-1 uppercase">Headquarters</span>
                  <span className="font-display font-bold text-white text-base">Katihar, Bihar</span>
                </div>
                <div className="bg-navy-900 p-4 rounded-lg border border-white/10">
                  <span className="font-mono text-xs text-amber-500 block mb-1 uppercase">Established</span>
                  <span className="font-display font-bold text-white text-base">2017 Incorporation</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <ScrollReveal direction="left">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src="/images/about-engineer.jpg"
                    alt="Topline Engineering Operations"
                    className="w-full h-[400px] object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* Verified Stats Row */}
      <section className="py-16 bg-navy-900 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {verifiedStats.map((stat, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1} direction="up">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block">{stat.label}</span>
                  <span className="font-display text-4xl font-extrabold text-white block">{stat.value}</span>
                  <span className="text-xs font-mono text-concrete-400 block">{stat.subtext}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
              Methodology
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Engineering Approach
            </h2>
            <p className="text-base text-concrete-300">
              How we approach civil works contracts to ensure quality and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Quality-Focused Execution",
                desc: "Rigorous material verification, concrete strength testing, and compliance with national civil engineering standards."
              },
              {
                title: "Practical Engineering",
                desc: "Adaptive problem-solving tailored to local ground conditions, hydrology, and structural load requirements."
              },
              {
                title: "Project Discipline",
                desc: "Disciplined site management, safety protocols, equipment fleet coordination, and timeline tracking."
              },
              {
                title: "Reliability",
                desc: "Transparent execution and dependable communication with project partners and stakeholders."
              },
              {
                title: "Long-Term Value",
                desc: "Constructing infrastructure built to withstand heavy traffic and environmental wear for long service life."
              },
              {
                title: "Safety Standards",
                desc: "Enforcing personal protective equipment (PPE), site safety barriers, and risk mitigation practices."
              }
            ].map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1} direction="up">
                <div className="bg-navy-900 border border-white/10 hover:border-amber-500/50 p-6 rounded-xl space-y-3 transition-all duration-300">
                  <div className="w-8 h-8 rounded bg-amber-500/10 text-amber-500 flex items-center justify-center font-mono font-bold text-xs">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-concrete-400 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values (4 Cards) */}
      <section className="py-24 bg-navy-900 border-y border-white/10 relative">
        <EngineeringOverlay opacity="opacity-15" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
              Core Pillars
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Integrity", icon: ShieldCheck, desc: "Fulfilling contracts with complete transparency, honesty, and accountability." },
              { title: "Quality", icon: Award, desc: "Zero compromises on concrete grades, structural reinforcement, or paving specs." },
              { title: "Reliability", icon: Target, desc: "Consistent performance and disciplined execution across every site." },
              { title: "Responsibility", icon: Compass, desc: "Prioritizing worker safety, public convenience, and durable infrastructure." }
            ].map((val, idx) => {
              const IconComp = val.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.1} direction="up">
                  <div className="bg-navy-950 border border-white/10 hover:border-amber-500/50 p-8 rounded-xl space-y-4 text-center group transition-all">
                    <div className="w-12 h-12 rounded-full bg-navy-900 border border-white/10 text-amber-500 flex items-center justify-center mx-auto group-hover:bg-amber-500 group-hover:text-navy-950 transition-all">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-500 transition-colors">
                      {val.title}
                    </h3>
                    <p className="text-xs text-concrete-400 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-24 bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
              History
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Journey
            </h2>
          </div>

          <div className="max-w-xl">
            <ScrollReveal direction="up">
              <div className="relative pl-8 border-l-2 border-amber-500 space-y-2">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-amber-500 border-4 border-navy-950" />
                <span className="font-mono text-sm text-amber-500 font-bold">2017</span>
                <h3 className="font-display text-xl font-bold text-white">Foundation &amp; Incorporation</h3>
                <p className="text-xs text-concrete-400 leading-relaxed">
                  Establishment of M/s Topline Infra-Projects Pvt. Ltd. in Katihar, Bihar, focusing on civil construction, road works, and structural contracts.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA onContactClick={() => setActivePage('contact')} />

    </div>
  );
}
