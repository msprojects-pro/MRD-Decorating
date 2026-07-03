import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ShieldAlert } from 'lucide-react';
import { ContactRequest } from '../types';

export default function Contact() {
  const [form, setForm] = useState<ContactRequest>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API submission
    setTimeout(() => {
      console.log('--- MRD Decorating - General Contact Form Submission ---');
      console.log(form);
      console.log('-------------------------------------------------------');
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-brand-brown font-semibold text-xs uppercase tracking-widest block">
            Get in touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight">
            Contact MRD Decorating
          </h2>
          <div className="h-1.5 w-16 bg-brand-brown rounded-full mx-auto" />
          <p className="text-brand-charcoal text-sm sm:text-base leading-relaxed">
            Ready to start your next decorating or property project? Leave us a message or call us directly. We offer professional, friendly consultations and complete free quotes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Contact Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Contact Details Cards */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-sm">
              <h3 className="font-display font-bold text-xl text-brand-dark">
                Contact Information
              </h3>
              
              <div className="h-px bg-gray-100" />
              
              <div className="space-y-4">
                {/* Phone */}
                <a
                  id="contact-info-phone-link"
                  href="tel:+447554272894"
                  className="flex items-start gap-4 p-2 rounded-xl hover:bg-brand-cream/40 transition-colors group"
                >
                  <div className="h-10 w-10 rounded-lg bg-brand-brown/10 text-brand-brown flex items-center justify-center flex-shrink-0 group-hover:bg-brand-brown group-hover:text-white transition-colors">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-charcoal-light uppercase tracking-wider">
                      Phone Number
                    </p>
                    <p className="text-sm sm:text-base font-bold text-brand-dark mt-0.5 group-hover:text-brand-brown transition-colors">
                      +44 7554 272894
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  id="contact-info-email-link"
                  href="mailto:info@mrddecorating.com"
                  className="flex items-start gap-4 p-2 rounded-xl hover:bg-brand-cream/40 transition-colors group"
                >
                  <div className="h-10 w-10 rounded-lg bg-brand-brown/10 text-brand-brown flex items-center justify-center flex-shrink-0 group-hover:bg-brand-brown group-hover:text-white transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-charcoal-light uppercase tracking-wider">
                      Email Address
                    </p>
                    <p className="text-sm sm:text-base font-bold text-brand-dark mt-0.5 group-hover:text-brand-brown transition-colors break-all">
                      info@mrddecorating.com
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4 p-2">
                  <div className="h-10 w-10 rounded-lg bg-brand-brown/10 text-brand-brown flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-charcoal-light uppercase tracking-wider">
                      Our Location
                    </p>
                    <p className="text-sm sm:text-base font-bold text-brand-dark mt-0.5">
                      New Rossington, Doncaster, UK
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4 p-2">
                  <div className="h-10 w-10 rounded-lg bg-brand-brown/10 text-brand-brown flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-charcoal-light uppercase tracking-wider">
                      Working Hours
                    </p>
                    <p className="text-sm sm:text-base font-bold text-brand-dark mt-0.5">
                      Mon - Sat: 08:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Column 2: GENERAL CONTACT FORM */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
              <h3 className="font-display font-bold text-xl text-brand-dark mb-6">
                Send Us a Message
              </h3>
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2" htmlFor="contact-name">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Jane Doe"
                          className="block w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2" htmlFor="contact-phone">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="contact-phone"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="07554 272894"
                          className="block w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2" htmlFor="contact-email">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@example.com"
                        className="block w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2" htmlFor="contact-subject">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="contact-subject"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="e.g. Living room wall plastering and paint query"
                        className="block w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2" htmlFor="contact-message">
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Please write details of the services you require..."
                        className="block w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-brand-cream/30 focus:outline-none focus:ring-2 focus:ring-brand-brown focus:border-transparent transition-all resize-none"
                      />
                    </div>

                    <button
                      id="contact-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-brand-brown hover:bg-brand-brown-hover text-white font-bold rounded-xl text-sm transition-colors shadow-lg shadow-brand-brown/15 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center"
                  >
                    <div className="mx-auto h-16 w-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-4">
                      <CheckCircle className="h-10 w-10" />
                    </div>
                    <h4 className="font-display text-xl font-bold text-brand-dark mb-2">Message Sent Successfully!</h4>
                    <p className="text-sm text-brand-charcoal max-w-md mx-auto mb-6 leading-relaxed">
                      Thank you for contacting MRD Decorating. We have logged your general inquiry and will get back to you via <strong>{form.email}</strong> or <strong>{form.phone}</strong> shortly.
                    </p>
                    <button
                      id="reset-contact-btn"
                      onClick={handleReset}
                      className="px-6 py-2 bg-brand-dark hover:bg-brand-brown text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
