'use client';

import { AnimatedSection } from './Animations';
import { 
  Home, 
  GraduationCap, 
  Stethoscope, 
  Building2, 
  Landmark, 
  Hotel, 
  Trees, 
  Store,
  Factory, 
  Tent, 
  Utensils, 
  Church 
} from 'lucide-react';

const industries = [
  { name: 'Residential', icon: Home, desc: 'Everyday comfort' },
  { name: 'Education', icon: GraduationCap, desc: 'Schools & colleges' },
  { name: 'Healthcare', icon: Stethoscope, desc: 'Hospitals & clinics' },
  { name: 'Corporate', icon: Building2, desc: 'Modern offices' },
  { name: 'Government', icon: Landmark, desc: 'Public institutions' },
  { name: 'Hospitality', icon: Hotel, desc: 'Hotels & resorts' },
  { name: 'Public Spaces', icon: Trees, desc: 'Parks & transit' },
  { name: 'Retail', icon: Store, desc: 'Showrooms & shops' },
  { name: 'Industrial', icon: Factory, desc: 'Heavy duty use' },
  { name: 'Events', icon: Tent, desc: 'Large gatherings' },
  { name: 'Food Service', icon: Utensils, desc: 'Cafes & dining' },
  { name: 'Institutions', icon: Church, desc: 'Community centers' },
];

export function Industries() {
  return (
    <AnimatedSection className="py-24 md:py-32 lg:py-40 bg-white" id="industries">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight text-graphite split-reveal">
            Furniture for every sector.
          </h2>
          <p className="mt-6 font-body text-lg text-slate leading-relaxed reveal-up">
            From homes to hospitals, schools to corporate offices — our products serve diverse sectors with the same unyielding standard of manufacturing quality.
          </p>
        </div>
        
        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div 
                key={i} 
                className="group relative bg-[#F9F8F5] border border-transparent rounded-2xl p-6 md:p-8 transition-all duration-400 ease-out hover:bg-white hover:border-bdr hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:-translate-y-1 reveal-up"
                style={{ transitionDelay: `${i * 20}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-ind-green mb-6 transition-transform duration-400 group-hover:scale-110">
                  <Icon strokeWidth={1.5} size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-graphite">{ind.name}</h3>
                <p className="mt-2 font-body text-sm text-slate">{ind.desc}</p>
                
                {/* Subtle arrow indicator on hover */}
                <div className="absolute top-8 right-6 opacity-0 -translate-x-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-x-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-bronze">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </AnimatedSection>
  );
}
