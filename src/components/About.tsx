import React from 'react';
import { Trophy, CheckCircle, Home, MapPin, Award } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: '15+ Years Excellence',
      description: 'More than a decade and a half of refined skill and local prestige in Doncaster and beyond.',
      icon: Award
    },
    {
      title: 'Flawless Prep & Finish',
      description: 'We believe 90% of a premium paint finish is in the preparation. We use dust-free sanding and superior materials.',
      icon: CheckCircle
    },
    {
      title: 'Bespoke Customization',
      description: 'From fully custom-designed media walls to unique decorative styles, we tailor every project to your home.',
      icon: Home
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Column / Circular Badge & Experience Card */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border-4 border-brand-brown bg-brand-dark shadow-xl flex items-center justify-center p-4">
              <div className="w-full h-full rounded-full border border-brand-brown/30 bg-brand-dark flex flex-col items-center justify-center text-center p-4 text-white">
                <span className="font-display font-black text-8xl tracking-tighter text-brand-brown select-none">M</span>
                <span className="text-[11px] font-extrabold tracking-widest uppercase mt-4 text-brand-cream select-none leading-none">
                  MRD DECORATING
                </span>
                <span className="text-[9px] text-brand-charcoal-light uppercase tracking-wider mt-2 select-none leading-none">
                  & Property Services
                </span>
              </div>
              
              {/* Overlapping badge */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-2 sm:-right-2 bg-brand-brown text-white py-4 px-6 rounded-2xl shadow-xl flex items-center gap-3 border border-white/20">
                <div className="text-4xl font-extrabold font-display leading-none">15+</div>
                <div className="text-[10px] font-bold uppercase tracking-wider leading-tight text-brand-cream/80">
                  Years of<br />Craftsmanship
                </div>
              </div>
            </div>
          </div>

          {/* Text/Content Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-brand-brown font-semibold text-xs uppercase tracking-wider">
                <MapPin className="h-4.5 w-4.5" />
                <span>Based in New Rossington, Doncaster</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight leading-tight">
                About MRD Decorating & Property Services LTD
              </h2>
              <div className="h-1.5 w-16 bg-brand-brown rounded-full" />
            </div>

            <p className="text-brand-charcoal text-base sm:text-lg font-light leading-relaxed">
              We are a fully insured, trusted, and highly experienced property renovation and decorating company based in <strong>New Rossington, Doncaster</strong>. Serving homeowners and commercial clients alike across South Yorkshire, we are renowned for our uncompromising eye for detail, reliable project management, and tidy workmanship.
            </p>

            <p className="text-brand-charcoal text-sm sm:text-base leading-relaxed">
              Whether you are looking to revitalize your bedrooms with luxury wallpaper, construct a spectacular modern media wall with smart LED lighting, skim rough walls to a glassy plaster finish, or execute a complete bathroom renovation, MRD delivers professional, high-end turn-key results.
            </p>

            {/* Values / Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {values.map((v, idx) => {
                const Icon = v.icon;
                return (
                  <div key={idx} className="space-y-2">
                    <div className="h-10 w-10 rounded-lg bg-brand-brown/10 flex items-center justify-center text-brand-brown">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-display font-bold text-brand-dark text-sm sm:text-base">
                      {v.title}
                    </h4>
                    <p className="text-brand-charcoal-light text-xs sm:text-sm leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
