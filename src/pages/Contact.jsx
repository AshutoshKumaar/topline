import React from 'react';
import { MapPin, Mail, Phone, Clock, ShieldCheck } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import StylizedMap from '../components/StylizedMap';
import ContactForm from '../components/ContactForm';
import EngineeringOverlay from '../components/EngineeringOverlay';

export default function Contact() {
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
              Let's Build Something That Lasts.
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="text-base sm:text-xl text-concrete-300">
              Have an infrastructure or construction requirement? Let's start a conversation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Two-Column Contact Section */}
      <section className="py-24 bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Col: Contact Info & Stylized Katihar Map */}
            <div className="lg:col-span-5 space-y-8">
              
              <ScrollReveal direction="up">
                <div className="bg-navy-900 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block">
                      Direct Contact
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Corporate Information
                    </h3>
                  </div>

                  <div className="space-y-5 text-sm">
                    {/* Location */}
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-navy-950 border border-white/10 text-amber-500 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-concrete-400 uppercase block">Base of Operations</span>
                        <span className="font-display font-bold text-white text-base">Katihar, Bihar, India</span>
                      </div>
                    </div>

                    {/* Email Placeholder */}
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-navy-950 border border-white/10 text-amber-500 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-concrete-400 uppercase block">Email Enquiry</span>
                        <span className="font-mono text-white text-sm">info@toplineinfra.com</span>
                      </div>
                    </div>

                    {/* Phone Placeholder */}
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-navy-950 border border-white/10 text-amber-500 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-concrete-400 uppercase block">Phone / Works Desk</span>
                        <span className="font-mono text-white text-sm">+91 (Contact Placeholder)</span>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-navy-950 border border-white/10 text-amber-500 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-concrete-400 uppercase block">Working Hours</span>
                        <span className="font-mono text-white text-xs">Mon – Sat: 09:00 AM – 06:00 PM IST</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center space-x-2 text-xs font-mono text-amber-500">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Established 2017 • Trade Name: Topline Infra-Projects</span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Stylized Katihar Map Graphic */}
              <ScrollReveal direction="up" delay={0.2}>
                <StylizedMap />
              </ScrollReveal>

            </div>

            {/* Right Col: Premium Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="up" delay={0.1}>
                <ContactForm />
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
