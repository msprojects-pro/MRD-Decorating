import React from 'react';
import { motion } from 'motion/react';
import { Paintbrush, Palette, Tv, Layers, Wrench, Home, Grid, Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data';

interface ServicesProps {
  onOpenQuote: () => void;
}

export default function Services({ onOpenQuote }: ServicesProps) {
  // Map string names to actual Lucide React components
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Paintbrush: Paintbrush,
    Palette: Palette,
    Tv: Tv,
    Layers: Layers,
    Wrench: Wrench,
    Home: Home,
    Grid: Grid
  };

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20">
          <span className="text-brand-brown font-semibold text-xs uppercase tracking-widest block">
            Our Expertise
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight">
            Premium Decorating & Property Services
          </h2>
          <div className="h-1.5 w-16 bg-brand-brown rounded-full mx-auto" />
          <p className="text-brand-charcoal text-sm sm:text-base leading-relaxed">
            From single-room painting to full property refurbishments and custom media wall builds, our highly trained tradesmen execute every task with absolute precision and premium finishes.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Paintbrush;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-gray-100 bg-brand-cream/10 p-6 sm:p-8 hover:bg-white hover:border-brand-brown/20 hover:shadow-xl transition-all duration-300"
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-xl bg-brand-brown/10 text-brand-brown flex items-center justify-center transition-colors group-hover:bg-brand-brown group-hover:text-white">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-brand-dark group-hover:text-brand-brown transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-brand-charcoal text-sm font-light leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Scope bullets */}
                  <ul className="space-y-2.5 mb-8">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-brand-charcoal-light">
                        <Check className="h-3.5 w-3.5 text-brand-brown mt-0.5 flex-shrink-0" />
                        <span className="leading-normal">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card footer CTA */}
                <button
                  id={`quote-service-${service.id}`}
                  onClick={onOpenQuote}
                  className="mt-auto w-full pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-semibold text-brand-brown group-hover:text-brand-brown-hover transition-colors cursor-pointer group-hover:translate-x-1 duration-300"
                >
                  <span>Inquire about this service</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Big Bottom Service Prompt */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 sm:p-8 rounded-2xl bg-brand-cream border border-brand-brown/10 max-w-3xl mx-auto w-full">
            <div className="text-left space-y-1">
              <h4 className="font-display font-bold text-brand-dark text-base sm:text-lg">
                Need a bespoke property services package?
              </h4>
              <p className="text-brand-charcoal text-xs sm:text-sm">
                We organize full turnkey refurbishments including plastering, tiling, and painting.
              </p>
            </div>
            <button
              id="services-consultation-btn"
              onClick={onOpenQuote}
              className="sm:ml-auto whitespace-nowrap bg-brand-brown hover:bg-brand-brown-hover text-white text-xs font-bold px-6 py-3 rounded-lg transition-colors shadow-md shadow-brand-brown/5 focus:outline-none cursor-pointer"
            >
              Get a Free Consultation
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
