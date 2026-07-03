import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-cream/10 -mr-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-brand-cream/10 -ml-48 -mb-48 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-brand-brown font-semibold text-xs uppercase tracking-widest block">
            Customer Reviews
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight">
            What Our Clients Say
          </h2>
          <div className="h-1.5 w-16 bg-brand-brown rounded-full mx-auto" />
          <p className="text-brand-charcoal text-sm sm:text-base leading-relaxed">
            Don't just take our word for it. We take pride in delivering flawless customer service and premium finishes. Read reviews from local homeowners in Doncaster.
          </p>
        </div>

        {/* Grid of Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-cream/10 rounded-2xl border border-gray-100 p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl hover:border-brand-brown/10 transition-all duration-300 relative"
            >
              {/* Quote mark decoration */}
              <div className="absolute top-6 right-6 text-brand-brown/15">
                <Quote className="h-8 w-8" />
              </div>

              <div className="space-y-4">
                {/* Stars and Service */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-brand-brown bg-brand-brown/5 px-2 py-0.5 rounded-md">
                    {t.service}
                  </span>
                </div>

                {/* Comment */}
                <p className="text-brand-charcoal text-sm sm:text-base font-light italic leading-relaxed relative">
                  "{t.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-bold text-brand-dark text-sm sm:text-base">
                    {t.name}
                  </h4>
                  <p className="text-brand-charcoal-light text-xs">
                    {t.location}
                  </p>
                </div>
                <span className="text-[10px] font-semibold text-brand-charcoal-light uppercase tracking-wider">
                  Verified Client
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Direct Trust Banner */}
        <div className="mt-16 text-center">
          <p className="text-xs sm:text-sm text-brand-charcoal">
            Want to see more of our daily operations? Ask us about our references during your consultation call.
          </p>
        </div>

      </div>
    </section>
  );
}
