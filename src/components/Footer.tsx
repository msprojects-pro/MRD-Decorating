import React from 'react';
import { Mail, Phone, MapPin, Shield, Calendar, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-white border-t border-white/5 relative z-10">
      
      {/* Top Footer Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full border border-brand-brown bg-white/5 flex items-center justify-center flex-shrink-0">
                <span className="font-display font-extrabold text-sm text-brand-brown">
                  M
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base tracking-tight leading-none text-white">
                  MRD DECORATING
                </span>
                <span className="text-[10px] text-gray-400 font-medium tracking-wider uppercase mt-0.5 leading-none">
                  & Property Services LTD
                </span>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed font-light max-w-sm">
              Transforming residential and commercial spaces through expert interior and exterior painting, wallpapering, plastering skimming, bespoke media walls, and complete property maintenance.
            </p>
            
            <div className="flex items-center gap-2.5 text-xs text-gray-400 font-medium">
              <Shield className="h-4 w-4 text-brand-brown" />
              <span>Full Public Liability Insurance & Accredited Service</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-brand-brown border-b border-white/10 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Home Page</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Our Team</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Our Property Services</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Recent Projects Gallery</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">Client Reviews</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Get in Touch</a>
              </li>
            </ul>
          </div>

          {/* Core Areas */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-brand-brown border-b border-white/10 pb-2">
              Service Locations
            </h4>
            <p className="text-gray-400 text-sm font-light leading-relaxed">
              Based in <strong>New Rossington, Doncaster</strong>, we cover all surrounding areas in South Yorkshire including Bawtry, Tickhill, Finningley, Bessacarr, Armthorpe, and central Doncaster.
            </p>
            
            <div className="pt-2">
              <p className="text-xs text-brand-brown font-semibold uppercase tracking-wider mb-2">
                Need Immediate Help?
              </p>
              <a
                id="footer-phone-direct"
                href="tel:+447554272894"
                className="inline-flex items-center gap-2 text-base font-bold text-white hover:text-brand-brown transition-colors"
              >
                <Phone className="h-4.5 w-4.5 text-brand-brown" />
                <span>+44 7554 272894</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Copyright Bar */}
      <div className="bg-brand-dark border-t border-white/5 text-xs text-gray-500 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p>© {new Date().getFullYear()} MRD Decorating And Property Services LTD. All rights reserved.</p>
            <p className="text-[10px] text-gray-600">Company Registered in England & Wales. Professional Local Tradesmen.</p>
          </div>
          
          <button
            id="back-to-top-btn"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-white/5 hover:bg-brand-brown hover:text-white transition-all text-gray-400 cursor-pointer"
            aria-label="Scroll back to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

    </footer>
  );
}
