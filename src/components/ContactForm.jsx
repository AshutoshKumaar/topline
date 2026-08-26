import React, { useState } from 'react';
import { Send, CheckCircle2, Shield, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: 'Civil Construction',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate animated submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="bg-navy-900 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-15 pointer-events-none" />

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
            className="space-y-6 relative z-10"
          >
            <div>
              <span className="font-mono text-xs text-amber-500 tracking-ultra uppercase block mb-1">
                Project Enquiry
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                Start a Conversation
              </h3>
              <p className="text-xs text-concrete-400 mt-1">
                Fill out your details below to discuss your civil construction or infrastructure requirement.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full bg-navy-950 border border-white/10 focus:border-amber-500 rounded-lg px-4 py-3 text-sm text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-2">
                  Company / Organization
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Apex Infrastructure Pvt. Ltd."
                  className="w-full bg-navy-950 border border-white/10 focus:border-amber-500 rounded-lg px-4 py-3 text-sm text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. rajesh@company.com"
                  className="w-full bg-navy-950 border border-white/10 focus:border-amber-500 rounded-lg px-4 py-3 text-sm text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full bg-navy-950 border border-white/10 focus:border-amber-500 rounded-lg px-4 py-3 text-sm text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                />
              </div>
            </div>

            {/* Project Type */}
            <div>
              <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-2">
                Project Category
              </label>
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full bg-navy-950 border border-white/10 focus:border-amber-500 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
              >
                <option value="Civil Construction">Civil Construction</option>
                <option value="Road & Highway Infrastructure">Road & Highway Infrastructure</option>
                <option value="Structural Works">Structural Concrete Works</option>
                <option value="Bridge & Infrastructure Works">Bridge & Viaduct Works</option>
                <option value="Project Execution">Project Execution & Works Contract</option>
                <option value="Engineering Solutions">Practical Engineering Solutions</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-2">
                Project Scope / Message *
              </label>
              <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Briefly describe your project requirements, location, timeline, or specifications..."
                className="w-full bg-navy-950 border border-white/10 focus:border-amber-500 rounded-lg px-4 py-3 text-sm text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-lg bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-xl shadow-amber-500/20 flex items-center justify-center space-x-2 active:scale-98 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Send Enquiry</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="py-16 text-center space-y-6 relative z-10"
          >
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500 text-amber-500 flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block">
                Submission Received
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                Thank you. Your enquiry has been received.
              </h3>
              <p className="text-sm text-concrete-300 max-w-md mx-auto leading-relaxed">
                Our engineering team at Topline Infra-Projects Pvt. Ltd. will review your project requirements and get in touch with you shortly.
              </p>
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  name: '',
                  company: '',
                  email: '',
                  phone: '',
                  projectType: 'Civil Construction',
                  message: ''
                });
              }}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-navy-950 text-amber-500 border border-amber-500/40 text-xs font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-navy-950 transition-all"
            >
              <span>Submit Another Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
