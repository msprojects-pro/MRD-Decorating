import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCallButton from './components/FloatingCallButton';
import QuoteModal from './components/QuoteModal';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const handleOpenQuote = () => setIsQuoteModalOpen(true);
  const handleCloseQuote = () => setIsQuoteModalOpen(false);

  return (
    <div className="min-h-screen bg-white font-sans text-brand-dark antialiased selection:bg-brand-brown selection:text-white">
      {/* Navigation */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Sections */}
      <main>
        {/* Hero Banner */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* About Company */}
        <About />

        {/* Detailed Services */}
        <Services onOpenQuote={handleOpenQuote} />

        {/* Project Gallery & Lightbox */}
        <Gallery />

        {/* Customer Testimonials */}
        <Testimonials />

        {/* General Contact Form & Map */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Button (Mobile) */}
      <FloatingCallButton />

      {/* Quote Request Modal */}
      <QuoteModal isOpen={isQuoteModalOpen} onClose={handleCloseQuote} />
    </div>
  );
}
