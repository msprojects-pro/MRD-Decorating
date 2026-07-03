import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, Maximize2, Sparkles } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data';
import { PortfolioItem } from '../types';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'painting', label: 'Painting & Decorating' },
    { id: 'media-walls', label: 'Media Walls' },
    { id: 'renovations', label: 'Property Refurbs' },
    { id: 'maintenance', label: 'Plastering & Repair' }
  ];

  const filteredItems = activeTab === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="gallery" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <span className="text-brand-brown font-semibold text-xs uppercase tracking-widest block">
            Our Work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight">
            Completed Projects Portfolio
          </h2>
          <div className="h-1.5 w-16 bg-brand-brown rounded-full mx-auto" />
          <p className="text-brand-charcoal text-sm sm:text-base leading-relaxed">
            Take a look at some of our recent professional decorating, custom media walls, and complete renovations executed across Doncaster. Real clients, flawless results.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-brand-brown text-white shadow-md shadow-brand-brown/10'
                  : 'bg-white text-brand-charcoal hover:bg-white/80 hover:text-brand-brown border border-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid of Items */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Thumbnail container */}
                <div className="relative aspect-4/3 overflow-hidden bg-gray-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category badge */}
                  <div className="absolute top-3 left-3 bg-brand-dark/80 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                    {item.categoryLabel}
                  </div>
                  
                  {/* Zoom click overlay */}
                  <button
                    id={`zoom-item-${item.id}`}
                    onClick={() => setSelectedItem(item)}
                    className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer"
                    aria-label="Zoom in on project"
                  >
                    <div className="h-10 w-10 bg-brand-brown rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <Maximize2 className="h-5 w-5" />
                    </div>
                  </button>
                </div>

                {/* Info block */}
                <div className="p-5 sm:p-6">
                  <h3 className="font-display font-bold text-brand-dark text-base sm:text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-charcoal text-xs sm:text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Lightbox Modal */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 cursor-pointer"
                onClick={() => setSelectedItem(null)}
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col md:flex-row"
              >
                {/* Close Button */}
                <button
                  id="close-lightbox"
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 z-20 rounded-full bg-brand-dark/80 text-white p-2 hover:bg-brand-brown transition-colors"
                  aria-label="Close lightbox"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Left image pane */}
                <div className="md:w-3/5 bg-brand-dark flex items-center justify-center">
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.title}
                    className="max-h-[50vh] md:max-h-[80vh] w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Right detail pane */}
                <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-white text-brand-dark">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-brown">
                      <Sparkles className="h-4 w-4" />
                      <span>{selectedItem.categoryLabel}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                      {selectedItem.title}
                    </h3>
                    <div className="h-1 w-12 bg-brand-brown rounded-full" />
                    <p className="text-sm text-brand-charcoal leading-relaxed font-light">
                      {selectedItem.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-100 mt-6 space-y-3">
                    <p className="text-[11px] text-brand-charcoal-light uppercase font-semibold tracking-wider">
                      Donecaster Contracting Standards
                    </p>
                    <div className="flex gap-4 text-xs text-brand-charcoal font-medium">
                      <span>✓ Dust-free Prepped</span>
                      <span>✓ Fully Insured</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
