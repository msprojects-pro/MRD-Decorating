import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Calendar, Phone, Mail, User, MessageSquare } from 'lucide-react';
import { SERVICES } from '../data';
import { QuoteRequest } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [form, setForm] = useState<QuoteRequest>({
    name: '',
    phone: '',
    email: '',
    service: SERVICES[0]?.id || '',
    details: '',
    timeframe: 'flexible'
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      console.log('--- MRD Decorating - Free Quote Request Submitted ---');
      console.log(form);
      console.log('----------------------------------------------------');
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setForm({
      name: '',
      phone: '',
      email: '',
      service: SERVICES[0]?.id || '',
      details: '',
      timeframe: 'flexible'
    });
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="bg-brand-dark px-6 py-4 flex items-center justify-between text-white border-b border-white/10">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight">Request a Free Quote</h3>
                <p className="text-xs text-gray-300">No-obligation, detailed estimation</p>
              </div>
              <button
                id="close-modal-btn"
                onClick={onClose}
                className="rounded-full p-1.5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5" htmlFor="quote-name">
                      Full Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-charcoal-light">
                        <User className="h-4.5 w-4.5" />
                      </div>
                      <input
                        type="text"
                        id="quote-name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="John Smith"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Contact Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5" htmlFor="quote-phone">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-charcoal-light">
                          <Phone className="h-4.5 w-4.5" />
                        </div>
                        <input
                          type="tel"
                          id="quote-phone"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="07554 272894"
                          className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5" htmlFor="quote-email">
                        Email Address *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-charcoal-light">
                          <Mail className="h-4.5 w-4.5" />
                        </div>
                        <input
                          type="email"
                          id="quote-email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="john@example.com"
                          className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5" htmlFor="quote-service">
                      Service Required *
                    </label>
                    <select
                      id="quote-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Timeframe Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5" htmlFor="quote-timeframe">
                      Desired Start Timeframe
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Urgent', 'Next 1-2 Months', 'Flexible'].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setForm({ ...form, timeframe: option.toLowerCase() })}
                          className={`py-1.5 px-3 border rounded-lg text-xs font-medium transition-all ${
                            form.timeframe === option.toLowerCase()
                              ? 'border-brand-brown bg-brand-brown/5 text-brand-brown'
                              : 'border-gray-200 text-brand-charcoal hover:bg-gray-55'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Details */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5" htmlFor="quote-details">
                      Project Description
                    </label>
                    <div className="relative">
                      <div className="absolute top-2.5 left-3 text-brand-charcoal-light">
                        <MessageSquare className="h-4.5 w-4.5" />
                      </div>
                      <textarea
                        id="quote-details"
                        rows={3}
                        value={form.details}
                        onChange={(e) => setForm({ ...form, details: e.target.value })}
                        placeholder="Please share dimensions or details about your space..."
                        className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit button */}
                  <button
                    id="submit-quote-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3 bg-brand-brown hover:bg-brand-brown-hover text-white font-medium rounded-lg text-sm transition-colors shadow-lg shadow-brand-brown/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Submit Estimate Request'
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto h-16 w-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-4">
                    <Check className="h-8 w-8" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-brand-dark mb-2">Request Received!</h4>
                  <p className="text-sm text-brand-charcoal max-w-sm mx-auto mb-6">
                    Thank you, <span className="font-semibold text-brand-dark">{form.name}</span>. We will review your project details and contact you within 24 hours to discuss your free quote.
                  </p>
                  <button
                    id="quote-success-ok-btn"
                    onClick={handleReset}
                    className="px-6 py-2 bg-brand-dark hover:bg-brand-brown text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    Close Window
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
