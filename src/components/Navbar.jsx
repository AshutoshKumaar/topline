import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ activePage, setActivePage, onJoinUsClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJoinUsAction = () => {
    setMobileMenuOpen(false);
    if (onJoinUsClick) {
      onJoinUsClick();
    } else {
      handleNavClick('contact');
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3.5 bg-navy-950/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'py-5 lg:py-7 bg-gradient-to-b from-navy-950/90 via-navy-950/40 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo / Corporate Wordmark */}
            <button
              onClick={() => handleNavClick('home')}
              className="group text-left flex items-center space-x-3.5 focus:outline-none"
            >
              {/* Emblem Badge */}
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-navy-800 to-navy-950 border border-amber-500/40 flex items-center justify-center shadow-lg group-hover:border-amber-500 transition-all duration-300 group-hover:shadow-amber-500/20">
                <div className="absolute inset-0.5 rounded-lg bg-navy-950 opacity-90" />
                <span className="relative z-10 font-display font-extrabold text-amber-500 text-2xl tracking-tighter group-hover:scale-110 transition-transform">
                  T
                </span>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border-2 border-navy-950 shadow-sm" />
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-display font-extrabold text-white text-lg sm:text-xl tracking-wider group-hover:text-amber-400 transition-colors uppercase">
                    TOPLINE
                  </span>
                  <span className="hidden sm:inline-block font-mono text-[9px] text-amber-500/90 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    EST. 2017
                  </span>
                </div>
                <span className="block font-mono text-[9px] sm:text-[10px] text-concrete-400 tracking-ultra uppercase -mt-0.5">
                  INFRA-PROJECTS PVT. LTD.
                </span>
              </div>
            </button>

            {/* Desktop Clean Full Header Navigation */}
            <nav className="hidden md:flex items-center space-x-2 lg:space-x-4">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-4 py-2 text-xs lg:text-sm font-bold tracking-wider uppercase transition-colors rounded-lg ${
                      isActive ? 'text-amber-500 font-extrabold' : 'text-concrete-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-500 shadow-[0_0_10px_#FF6B00]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Action CTA Button (Join Us) */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={handleJoinUsAction}
                className="relative group inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-navy-950 font-extrabold text-xs lg:text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(255,107,0,0.3)] hover:shadow-[0_0_25px_rgba(255,107,0,0.5)] active:scale-95 cursor-pointer z-10"
              >
                <span>Join Us</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </button>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex md:hidden items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-navy-900 text-concrete-200 border border-white/10 hover:text-white hover:border-amber-500/50 focus:outline-none transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-amber-500" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Animated Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[70px] z-40 md:hidden bg-navy-950/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8 shadow-2xl"
          >
            <div className="flex flex-col space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-[10px] font-mono tracking-ultra text-amber-500 uppercase">
                  Navigation Menu
                </span>
                <span className="text-[10px] font-mono text-concrete-400 uppercase">
                  Topline Infra-Projects
                </span>
              </div>

              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between text-left py-3.5 px-3 rounded-lg text-base font-bold tracking-wider transition-all ${
                    activePage === item.id
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30 pl-4'
                      : 'text-concrete-200 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-concrete-500">0{index + 1}</span>
                </button>
              ))}

              <div className="pt-4">
                <button
                  onClick={handleJoinUsAction}
                  className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-amber-500 text-navy-950 font-extrabold text-sm tracking-wider uppercase shadow-xl shadow-amber-500/25 active:scale-98"
                >
                  <span>Join Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-2 text-center">
                <p className="font-mono text-[10px] text-concrete-400 uppercase tracking-widest">
                  © 2026 Topline Infra-Projects Pvt. Ltd.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
