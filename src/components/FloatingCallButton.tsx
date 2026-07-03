import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';

export default function FloatingCallButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button after scrolling down 200px
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <a
      id="floating-call-now-button"
      href="tel:+447554272894"
      className="fixed bottom-6 right-6 z-40 md:hidden flex items-center justify-center h-14 w-14 bg-brand-brown hover:bg-brand-brown-hover text-white rounded-full shadow-lg shadow-brand-brown/40 border border-white/20 hover:scale-105 active:scale-95 transition-all animate-bounce"
      aria-label="Call MRD Decorating Now"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
