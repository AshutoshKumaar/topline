import React from 'react';
import { MapPin, Mail, Phone, ArrowUpRight, Shield } from 'lucide-react';

export default function Footer({ setActivePage }) {
  const handleNavClick = (id) => {
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-navy-950 text-concrete-300 border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Background Subtle Blueprint Lines */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Col 1 & 2: Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded bg-navy-900 border border-amber-500/40 flex items-center justify-center">
                <span className="font-display font-extrabold text-amber-500 text-xl">T</span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-white text-lg tracking-wider uppercase">
                  TOPLINE
                </span>
                <span className="block font-mono text-[9px] text-concrete-400 tracking-ultra uppercase -mt-1">
                  INFRA-PROJECTS PVT. LTD.
                </span>
              </div>
            </div>

            <p className="text-sm text-concrete-400 leading-relaxed max-w-md">
              Topline Infra-Projects Private Limited is an infrastructure and civil construction company based in Katihar, Bihar, dedicated to engineering discipline, quality execution, and structural longevity.
            </p>

            <div className="flex items-center space-x-2 text-xs font-mono text-amber-500 uppercase tracking-widest bg-navy-900/80 px-3 py-1.5 rounded border border-amber-500/20 w-fit">
              <Shield className="w-3.5 h-3.5" />
              <span>Established 2017 • Civil Works Contract</span>
            </div>
          </div>

          {/* Col 3: Navigation Sitemap */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs text-amber-500 tracking-ultra uppercase">Sitemap</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Services & Capabilities' },
                { id: 'projects', label: 'Project Gallery' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="text-concrete-400 hover:text-amber-500 transition-colors flex items-center space-x-1.5"
                  >
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Services */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs text-amber-500 tracking-ultra uppercase">Core Services</h4>
            <ul className="space-y-2 text-xs text-concrete-400">
              <li>Civil Construction Works</li>
              <li>Road & Highway Infrastructure</li>
              <li>Structural Concrete Engineering</li>
              <li>Bridge & Viaduct Development</li>
              <li>Project Execution Management</li>
              <li>Practical Engineering Solutions</li>
            </ul>
          </div>

          {/* Col 5: Location & Contact Details */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs text-amber-500 tracking-ultra uppercase">Headquarters</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3 text-concrete-300">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-1" />
                <span>Katihar, Bihar, India</span>
              </div>
              <div className="flex items-center space-x-3 text-concrete-400 text-xs">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="font-mono">info@toplineinfra.com</span>
              </div>
              <div className="flex items-center space-x-3 text-concrete-400 text-xs">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="font-mono">+91 (Placeholder / Enquiry Direct)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-concrete-500 font-mono">
          <p>© 2026 Topline Infra-Projects Pvt. Ltd. All Rights Reserved.</p>
          <p className="mt-4 sm:mt-0">Trade Name: M/s Topline Infra-Projects Pvt. Ltd.</p>
        </div>
      </div>
    </footer>
  );
}
