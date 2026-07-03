import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Trophy, Phone, ArrowRight } from 'lucide-react';
import { HERO_PATH } from '../data';

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 bg-brand-dark overflow-hidden"
    >
      {/* Background Image with Layered Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_PATH}
          alt="Luxury living room with bespoke media wall and premium painting"
          className="h-full w-full object-cover object-center scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        {/* Layer 1: Charcoal/Dark overlay */}
        <div className="absolute inset-0 bg-brand-dark/75 mix-blend-multiply" />
        {/* Layer 2: Deep brown glowing radial/linear gradient from bottom-left */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-brown/40 via-brand-dark/60 to-brand-dark/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main content column */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            {/* Highlighting Experience badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-brown/30 border border-brand-brown/40 backdrop-blur-md"
            >
              <Trophy className="h-4 w-4 text-brand-brown" />
              <span className="text-xs font-semibold uppercase tracking-wider text-white">
                Over 15 Years Professional Experience
              </span>
            </motion.div>

            {/* Premium Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
                Transforming Spaces with{' '}
                <span className="text-brand-brown block sm:inline">Expert Craftsmanship</span>
              </h1>
            </motion.div>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-300 max-w-2xl font-light leading-relaxed"
            >
              MRD Decorating & Property Services LTD — providing premium painting, decorating, custom media walls, and comprehensive refurbishments in Doncaster, South Yorkshire, and surrounding regions.
            </motion.p>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-lg text-gray-300"
            >
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-brand-brown flex-shrink-0" />
                <span className="text-sm font-medium">Fully Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand-brown flex-shrink-0" />
                <span className="text-sm font-medium">Flawless Finish</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <Trophy className="h-5 w-5 text-brand-brown flex-shrink-0" />
                <span className="text-sm font-medium">Local & Trusted</span>
              </div>
            </motion.div>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                id="hero-quote-btn"
                onClick={onOpenQuote}
                className="group px-8 py-4 bg-brand-brown hover:bg-brand-brown-hover text-white font-bold rounded-xl shadow-lg shadow-brand-brown/20 transition-all flex items-center justify-center gap-2 cursor-pointer text-base focus:outline-none"
              >
                <span>Request Free Quote</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                id="hero-call-btn"
                href="tel:+447554272894"
                className="px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/40 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 backdrop-blur-xs text-base focus:outline-none"
              >
                <Phone className="h-5 w-5 text-brand-brown" />
                <span>Call Now: 07554 272894</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Wave Divider at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-brand-cream to-transparent pointer-events-none" />
    </section>
  );
}
