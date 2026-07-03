import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface NavbarProps {
  onOpenQuote: () => void;
}

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <a
              id="brand-logo-link"
              href="#home"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="relative h-11 w-11 rounded-full border-2 border-brand-brown bg-brand-dark flex items-center justify-center shadow-md flex-shrink-0 transition-transform group-hover:scale-105">
                <span className="font-display font-extrabold text-lg text-white leading-none">
                  M
                </span>
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-brown text-[8px] font-black text-white">
                  R
                </span>
              </div>
              <div className="flex flex-col">
                <span className={`font-display font-extrabold text-sm sm:text-base tracking-tight leading-none transition-colors ${
                  isScrolled ? 'text-brand-dark' : 'text-white'
                }`}>
                  MRD DECORATING
                </span>
                <span className={`text-[9px] font-medium tracking-wider uppercase mt-1 leading-none ${
                  isScrolled ? 'text-brand-charcoal' : 'text-gray-300'
                }`}>
                  & Property Services
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6" aria-label="Desktop Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-brown focus:outline-none focus:underline ${
                    isScrolled ? 'text-brand-charcoal' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                id="header-phone-link"
                href="tel:+447554272894"
                className={`flex items-center gap-2 text-sm font-semibold transition-colors focus:outline-none ${
                  isScrolled ? 'text-brand-dark hover:text-brand-brown' : 'text-white hover:text-gray-200'
                }`}
              >
                <Phone className="h-4 w-4 text-brand-brown" />
                <span>+44 7554 272894</span>
              </a>
              <button
                id="header-quote-btn"
                onClick={onOpenQuote}
                className="bg-brand-brown hover:bg-brand-brown-hover text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-all shadow-md shadow-brand-brown/10 hover:shadow-lg focus:outline-none cursor-pointer"
              >
                Get a Free Quote
              </button>
            </div>

            {/* Mobile Actions Container */}
            <div className="flex md:hidden items-center gap-2">
              <a
                id="mobile-header-phone-link"
                href="tel:+447554272894"
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-brand-dark' : 'text-white'
                }`}
                aria-label="Call MRD Decorating"
              >
                <Phone className="h-5 w-5" />
              </a>
              
              {/* Menu Toggle */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors focus:outline-none ${
                  isScrolled ? 'text-brand-dark' : 'text-white'
                }`}
                aria-label={isMobileMenuOpen ? 'Close main menu' : 'Open main menu'}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-30 transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Panel */}
        <div
          className={`absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white shadow-xl flex flex-col pt-24 px-6 pb-6 transition-transform duration-300 ease-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-dark hover:text-brand-brown transition-colors focus:outline-none"
              >
                {link.name}
              </a>
            ))}
            
            <div className="h-px bg-gray-100 my-2" />
            
            <a
              id="mobile-drawer-call-link"
              href="tel:+447554272894"
              className="flex items-center gap-3 text-brand-dark hover:text-brand-brown font-semibold text-sm"
            >
              <Phone className="h-5 w-5 text-brand-brown" />
              <span>+44 7554 272894</span>
            </a>
            
            <button
              id="mobile-drawer-quote-btn"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full bg-brand-brown hover:bg-brand-brown-hover text-white text-center font-bold py-3 rounded-lg text-sm shadow-md cursor-pointer transition-colors"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
