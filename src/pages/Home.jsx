import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck, CheckCircle2, Layers, Cpu, Compass, HardHat } from 'lucide-react';
import { motion } from 'framer-motion';
import TextReveal from '../components/TextReveal';
import ScrollReveal from '../components/ScrollReveal';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import EngineeringOverlay from '../components/EngineeringOverlay';
import FinalCTA from '../components/FinalCTA';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { verifiedStats } from '../data/stats';

export default function Home({ setActivePage, setSelectedService, setSelectedProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filterOptions = ['All', 'Civil', 'Roads', 'Structures', 'Infrastructure'];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());

  const scrollToIntro = () => {
    document.getElementById('intro-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-navy-950 text-concrete-100 min-h-screen overflow-x-hidden">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (21:9 Cinematic ultra-wide visuals)                        */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
        
        {/* AI Hero Image with Slow Zoom & Vignette */}
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.15 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 12, ease: "easeOut" }}
            src="/images/hero-infrastructure.jpg"
            alt="Topline Infra-Projects Infrastructure"
            className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
          />
          {/* Multi-stage dark gradient overlays for cinematic contrast & editorial typography */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/60 to-transparent" />
        </div>

        {/* Blueprint Engineering Lines Overlay */}
        <EngineeringOverlay opacity="opacity-30" />

        {/* Hero Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-12 sm:pt-20">
          <div className="max-w-3xl space-y-6">
            
            {/* Eyebrow Label */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-navy-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-500/30 text-amber-500 font-mono text-xs tracking-ultra uppercase shadow-xl"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>TOPLINE INFRA-PROJECTS</span>
            </motion.div>

            {/* Main Editorial Heading */}
            <div className="space-y-2">
              <TextReveal
                as="h1"
                text={"Building Infrastructure.\nCreating Possibilities."}
                className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08]"
                delay={0.4}
              />
            </div>

            {/* Supporting Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-base sm:text-xl text-concrete-300 font-normal leading-relaxed max-w-2xl"
            >
              Civil construction and infrastructure solutions built around precision, reliability and lasting value. Base of operations in Katihar, Bihar.
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4"
            >
              <button
                onClick={() => {
                  document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 rounded-lg bg-amber-500 hover:bg-amber-600 text-navy-950 font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-2xl shadow-amber-500/25 flex items-center justify-center space-x-2 group active:scale-95"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActivePage('contact')}
                className="px-8 py-4 rounded-lg bg-navy-900/90 hover:bg-navy-800 text-white border border-white/20 hover:border-amber-500/50 font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 backdrop-blur-md flex items-center justify-center shadow-lg active:scale-95"
              >
                <span>Contact Us</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer"
          onClick={scrollToIntro}
        >
          <span className="font-mono text-[10px] text-concrete-400 uppercase tracking-widest mb-2">
            Scroll To Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border border-white/20 flex items-center justify-center p-1"
          >
            <div className="w-1.5 h-3 bg-amber-500 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INTRODUCTION SECTION (Split-screen editorial layout)                   */}
      {/* ========================================================================= */}
      <section id="intro-section" className="py-24 bg-navy-900 border-t border-white/10 relative overflow-hidden">
        <EngineeringOverlay opacity="opacity-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Big Editorial Statement */}
            <div className="lg:col-span-6 space-y-4">
              <ScrollReveal direction="up">
                <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
                  Core Philosophy
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
                  Infrastructure is more than construction. <br />
                  <span className="text-amber-500">It's about building what lasts.</span>
                </h2>
              </ScrollReveal>
            </div>

            {/* Right Company Story Preview */}
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal direction="up" delay={0.2}>
                <p className="text-base sm:text-lg text-concrete-300 leading-relaxed">
                  Topline Infra-Projects Pvt. Ltd. is an infrastructure and civil construction company based in Katihar, Bihar, focused on dependable execution, engineering discipline and quality-driven construction.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.3}>
                <p className="text-sm text-concrete-400 leading-relaxed">
                  We approach every civil works contract with precise site planning, structural safety, and high-grade material selection, ensuring sustainable utility across regional transport and public infrastructure.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.4}>
                <button
                  onClick={() => setActivePage('about')}
                  className="inline-flex items-center space-x-2 text-amber-500 font-bold text-sm uppercase tracking-wider hover:text-amber-400 transition-colors group"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. COMPANY HIGHLIGHTS (Verified statistics horizontal row)               */}
      {/* ========================================================================= */}
      <section className="py-16 bg-navy-950 border-y border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            {verifiedStats.map((stat, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.15} direction="up" className="pt-6 md:pt-0">
                <div className="space-y-2">
                  <span className="block font-mono text-xs text-amber-500 uppercase tracking-widest">
                    {stat.label}
                  </span>
                  <span className="block font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                    {stat.value}
                  </span>
                  <span className="block text-xs font-mono text-concrete-400">
                    {stat.subtext}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SERVICES SECTION (6 Premium Service Cards Grid)                        */}
      {/* ========================================================================= */}
      <section className="py-28 bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
            <div className="space-y-3">
              <span className="font-mono text-xs text-amber-500 tracking-ultra uppercase block">
                Capabilities & Services
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                What We Do
              </h2>
            </div>
            <p className="text-sm text-concrete-400 font-mono max-w-md mt-4 md:mt-0">
              Built around engineering, execution and reliability.
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.1} direction="up">
                <ServiceCard
                  service={service}
                  onSelect={(svc) => {
                    setSelectedService && setSelectedService(svc);
                    setActivePage('services');
                  }}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. WHY TOPLINE SECTION (Dark Premium Grid)                               */}
      {/* ========================================================================= */}
      <section className="py-24 bg-navy-900 border-y border-white/10 relative overflow-hidden">
        <EngineeringOverlay opacity="opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-16 space-y-3">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
              Core Principles
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Why Topline
            </h2>
            <p className="text-base text-concrete-300">
              Our infrastructure engineering and civil construction practices are guided by four essential commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Quality",
                desc: "A commitment to dependable construction standards, tested materials, and code compliance.",
                icon: ShieldCheck
              },
              {
                title: "Reliability",
                desc: "Focused execution and responsible project delivery according to agreed milestone schedules.",
                icon: CheckCircle2
              },
              {
                title: "Precision",
                desc: "An engineering-led approach to site surveying, load calculations, and structural execution.",
                icon: Cpu
              },
              {
                title: "Long-Term Value",
                desc: "Building durable infrastructure designed for decades of sustained utility.",
                icon: Layers
              }
            ].map((item, idx) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.1} direction="up">
                  <div className="h-full bg-navy-950/80 border border-white/10 hover:border-amber-500/50 p-8 rounded-xl transition-all duration-300 space-y-4 group">
                    <div className="w-12 h-12 rounded-lg bg-navy-900 border border-white/10 text-amber-500 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-navy-950 transition-all">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-500 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-concrete-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. PROCESS SECTION (4-Step Animated Execution Timeline)                    */}
      {/* ========================================================================= */}
      <section className="py-28 bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-xs text-amber-500 tracking-ultra uppercase block">
              Methodology
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              From Planning to Execution
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line across steps on Desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500/10 via-amber-500/40 to-amber-500/10 -translate-y-6 z-0" />

            {[
              { num: "01", title: "Understand", desc: "Understand project requirements, scope, site hydrology, and engineering objectives." },
              { num: "02", title: "Plan", desc: "Develop a practical execution approach, material schedules, and fleet deployment." },
              { num: "03", title: "Execute", desc: "Focus on disciplined civil construction, quality inspection, and milestone execution." },
              { num: "04", title: "Deliver", desc: "Deliver completed infrastructure with attention to structural quality and longevity." }
            ].map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.15} direction="up" className="relative z-10">
                <div className="bg-navy-900 border border-white/10 hover:border-amber-500/50 p-6 rounded-xl space-y-4 text-center group transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-navy-950 border border-amber-500 text-amber-500 font-mono font-bold text-sm flex items-center justify-center mx-auto group-hover:bg-amber-500 group-hover:text-navy-950 transition-colors shadow-lg">
                    {step.num}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-amber-500 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-concrete-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. FULL-WIDTH CINEMATIC BREAK BANNER                                      */}
      {/* ========================================================================= */}
      <section className="relative h-[45vh] sm:h-[55vh] flex items-center justify-center overflow-hidden border-y border-white/10">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/service-highway.jpg"
            alt="Infrastructure Landscape"
            className="w-full h-full object-cover object-center filter brightness-75 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4">
          <ScrollReveal direction="up">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
              Infrastructure Standard
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Built for today. <br />
              <span className="text-amber-500">Designed to endure.</span>
            </h2>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. ABOUT PREVIEW SECTION                                                 */}
      {/* ========================================================================= */}
      <section className="py-24 bg-navy-900 border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left AI Image */}
            <div className="lg:col-span-6 relative">
              <ScrollReveal direction="right">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src="/images/about-engineer.jpg"
                    alt="Indian Civil Engineer Inspecting Site"
                    className="w-full h-96 sm:h-[450px] object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-navy-950/90 backdrop-blur-md p-4 rounded-xl border border-white/10">
                    <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest block">
                      Operational Focus
                    </span>
                    <span className="font-display font-bold text-white text-sm">
                      Katihar, Bihar • Established 2017
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Editorial Story */}
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal direction="up">
                <span className="font-mono text-xs text-amber-500 uppercase tracking-ultra block">
                  Company Identity
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
                  Built on Experience. <br />
                  Driven by Execution.
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <p className="text-base text-concrete-300 leading-relaxed">
                  Established in 2017, M/s Topline Infra-Projects Pvt. Ltd. has grown as a dependable infrastructure and civil construction firm based in Katihar, Bihar.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <p className="text-sm text-concrete-400 leading-relaxed">
                  Our team brings practical engineering experience to civil works contracts, road infrastructure, structural concrete framing, and public works projects across eastern India.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.3}>
                <button
                  onClick={() => setActivePage('about')}
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-navy-950 font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-amber-500/20"
                >
                  <span>About Topline</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. PROJECT SHOWCASE GALLERY                                              */}
      {/* ========================================================================= */}
      <section id="projects-section" className="py-28 bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10">
            <div className="space-y-3">
              <span className="font-mono text-xs text-amber-500 tracking-ultra uppercase block">
                Visual Portfolio
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Built With Purpose.
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
              {filterOptions.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all ${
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

          {/* Asymmetric Masonry Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                className={idx === 0 ? "md:col-span-2 lg:col-span-2" : ""}
                onSelect={(p) => {
                  setSelectedProject && setSelectedProject(p);
                  setActivePage('projects');
                }}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => setActivePage('projects')}
              className="inline-flex items-center space-x-2 text-amber-500 font-bold text-xs uppercase tracking-wider hover:text-amber-400 transition-colors"
            >
              <span>View Full Project Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. FINAL CTA SECTION                                                    */}
      {/* ========================================================================= */}
      <FinalCTA onContactClick={() => setActivePage('contact')} />

    </div>
  );
}
