'use client';

import { AnimatedSection } from './Animations';
import { ArrowRight, Download } from 'lucide-react';
import Link from 'next/link';

export function Products() {
  return (
    <AnimatedSection className="py-24 md:py-32 lg:py-40" id="products">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div>
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze reveal-up inline-block">Product Range</span>
            <h2 className="mt-4 font-display text-3xl md:text-5xl lg:text-[56px] font-semibold leading-[1] tracking-tight text-graphite split-reveal">
              Engineered for<br />every space.
            </h2>
          </div>
          <div className="flex flex-col gap-6 reveal-up">
            <p className="font-body text-base text-slate leading-relaxed max-w-md">
              A comprehensive range of over 30 premium moulded plastic furniture collections designed for homes, workplaces, institutions, and public spaces.
            </p>
            <Link href="/catalog" className="inline-flex items-center gap-3 font-display font-semibold text-ind-green hover:text-bronze transition-colors interactive-el w-fit">
              View Full Digital Catalog <ArrowRight size={20} />
            </Link>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Chairs */}
          <div className="relative overflow-hidden group rounded-xl reveal-up interactive-el aspect-square md:aspect-[4/5] bg-graphite">
            <img src="/images/catalog/page-8.jpg" alt="Premium Seating" className="absolute inset-0 w-full h-full object-cover object-center opacity-60 transition-transform duration-300 ease-out group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none"></div>
            
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end pointer-events-none">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/70 mb-3">01</span>
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-white mb-3">Premium Seating</h3>
              <p className="font-body text-sm md:text-base text-white/80 leading-relaxed max-w-sm mb-6">
                Esteem, Prestige, Hector, and Boss collections. Ergonomic designs engineered for superior strength and all-day comfort.
              </p>
              <Link href="/catalog" className="inline-flex items-center gap-2 font-body text-sm font-medium text-white hover:text-ind-green interactive-el pointer-events-auto w-fit">
                Explore Collection <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Dining Sets */}
          <div className="relative overflow-hidden group rounded-xl reveal-up interactive-el aspect-square md:aspect-[4/5] bg-graphite">
            <img src="/images/catalog/page-31.jpg" alt="Dining Sets" className="absolute inset-0 w-full h-full object-cover object-center opacity-60 transition-transform duration-300 ease-out group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none"></div>
            
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end pointer-events-none">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/70 mb-3">02</span>
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-white mb-3">Dining & Tables</h3>
              <p className="font-body text-sm md:text-base text-white/80 leading-relaxed max-w-sm mb-6">
                Ibiza, Maxima, and Apex collections. Modular, robust, and elegantly designed tables for every gathering.
              </p>
              <Link href="/catalog" className="inline-flex items-center gap-2 font-body text-sm font-medium text-white hover:text-ind-green interactive-el pointer-events-auto w-fit">
                Explore Collection <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Stools & Patlas */}
          <div className="relative overflow-hidden group rounded-xl reveal-up interactive-el aspect-square md:aspect-[4/5] bg-graphite">
            <img src="/images/catalog/page-24.jpg" alt="Stools & Patlas" className="absolute inset-0 w-full h-full object-cover object-center opacity-60 transition-transform duration-300 ease-out group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none"></div>
            
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end pointer-events-none">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/70 mb-3">03</span>
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-white mb-3">Stools & Patlas</h3>
              <p className="font-body text-sm md:text-base text-white/80 leading-relaxed max-w-sm mb-6">
                Tuff Range. Compact, stackable, and surprisingly sturdy seating solutions for versatile utility.
              </p>
              <Link href="/catalog" className="inline-flex items-center gap-2 font-body text-sm font-medium text-white hover:text-ind-green interactive-el pointer-events-auto w-fit">
                Explore Collection <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Kids Furniture */}
          <div className="relative overflow-hidden group rounded-xl reveal-up interactive-el aspect-square md:aspect-[4/5] bg-graphite">
            <img src="/images/catalog/page-23.jpg" alt="Kids Collection" className="absolute inset-0 w-full h-full object-cover object-center opacity-60 transition-transform duration-300 ease-out group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none"></div>
            
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end pointer-events-none">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/70 mb-3">04</span>
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-white mb-3">Kids Collection</h3>
              <p className="font-body text-sm md:text-base text-white/80 leading-relaxed max-w-sm mb-6">
                Anmol Baby Chairs. Safe, colorful, and durable designs that foster independence for your growing child.
              </p>
              <Link href="/catalog" className="inline-flex items-center gap-2 font-body text-sm font-medium text-white hover:text-ind-green interactive-el pointer-events-auto w-fit">
                Explore Collection <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center reveal-up">
          <Link href="/catalog" className="magnetic-btn border-2 border-graphite text-graphite font-display font-semibold px-10 py-5 rounded-full hover:bg-graphite hover:text-white transition-all duration-400 interactive-el cta-el inline-flex items-center gap-3 text-lg">
            <span className="relative z-10">Open Complete Catalog</span>
            <ArrowRight size={20} className="relative z-10" />
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}
