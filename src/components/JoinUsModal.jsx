import React, { useState } from 'react';
import { X, Send, CheckCircle2, Briefcase, Building2, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function JoinUsModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    roleCategory: 'Project / Works Contract',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      roleCategory: 'Project / Works Contract',
      message: ''
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-navy-950/80"
          onClick={onClose}
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-xl bg-navy-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Subtle background grid */}
          <div className="absolute inset-0 bg-blueprint-grid opacity-15 pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-concrete-400 hover:text-amber-500 p-2 rounded-lg bg-navy-950 border border-white/10 hover:border-amber-500/50 transition-all z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              <div className="space-y-1">
                <span className="inline-flex items-center space-x-1.5 font-mono text-xs text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 uppercase tracking-widest">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Join Topline Network</span>
                </span>
                <h3 className="font-display text-2xl font-extrabold text-white pt-1">
                  Join Us / Work Together
                </h3>
                <p className="text-xs text-concrete-300">
                  Connect with M/s Topline Infra-Projects Pvt. Ltd. for civil works, career opportunities, or vendor partnerships.
                </p>
              </div>

              {/* Form Category Selector */}
              <div>
                <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-1.5">
                  I Want To Connect As *
                </label>
                <select
                  name="roleCategory"
                  value={formData.roleCategory}
                  onChange={handleChange}
                  className="w-full bg-navy-950 border border-white/15 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                >
                  <option value="Project / Works Contract">Project Client / Works Contract</option>
                  <option value="Engineer / Site Professional">Civil Engineer / Site Supervisor</option>
                  <option value="Subcontractor / Equipment Supplier">Subcontractor / Fleet & Material Supplier</option>
                  <option value="General Partner Enquiry">General Business Enquiry</option>
                </select>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-navy-950 border border-white/15 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-navy-950 border border-white/15 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="yourname@domain.com"
                  className="w-full bg-navy-950 border border-white/15 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-concrete-300 uppercase tracking-wider mb-1.5">
                  Message / Details *
                </label>
                <textarea
                  name="message"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Briefly state your requirement, project scope, experience, or equipment available..."
                  className="w-full bg-navy-950 border border-white/15 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-concrete-500 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-navy-950 font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 flex items-center justify-center space-x-2 active:scale-98 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Submit Application</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="py-8 text-center space-y-4 relative z-10">
              <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-500 text-amber-500 flex items-center justify-center mx-auto shadow-xl">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block">
                  Application Received
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Thank You for Connecting!
                </h3>
                <p className="text-xs text-concrete-300 max-w-sm mx-auto leading-relaxed">
                  Your Join Us response has been submitted to Topline Infra-Projects Pvt. Ltd. Our team will contact you shortly.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-lg bg-amber-500 text-navy-950 font-extrabold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors shadow-md"
              >
                Done / Close
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
