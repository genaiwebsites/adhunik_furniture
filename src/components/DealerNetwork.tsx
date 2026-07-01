'use client';

import { AnimatedSection } from './Animations';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function DealerNetwork() {
  const stat1Ref = useRef<HTMLDivElement>(null);
  const stat2Ref = useRef<HTMLDivElement>(null);
  const stat3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    [stat1Ref, stat2Ref, stat3Ref].forEach(ref => {
      if (!ref.current) return;
      const target = parseInt(ref.current.dataset.target || '0');
      const suffix = ref.current.dataset.suffix || '';
      const counter = { val: 0 };
      
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.to(counter, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              if (ref.current) {
                ref.current.textContent = Math.round(counter.val).toLocaleString('en-IN') + suffix;
              }
            }
          });
        }
      });
    });
  }, []);

  return (
    <AnimatedSection className="py-24 md:py-32 lg:py-40 bg-ind-green text-ivory">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-[rgba(247,245,241,0.5)] reveal-up inline-block">Dealer Network</span>
            <h2 className="mt-4 font-display text-3xl md:text-5xl lg:text-[56px] font-semibold leading-[1] tracking-tight split-reveal">
              Nationwide presence.<br />Local reliability.
            </h2>
          </div>
          <div>
            <p className="font-body text-base md:text-lg text-[rgba(247,245,241,0.7)] leading-relaxed reveal-up">
              Adhunik furniture reaches end-users through a network of 500+ dealers and distributors across India. Our partners are supported with consistent supply, product training, and marketing collateral to drive retail performance.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6">
              <div className="reveal-up">
                <div ref={stat1Ref} className="font-display text-3xl md:text-4xl font-semibold stat-number" data-target="500" data-suffix="+">0</div>
                <div className="mt-1 font-body text-sm text-[rgba(247,245,241,0.5)]">Dealers</div>
              </div>
              <div className="reveal-up">
                <div ref={stat2Ref} className="font-display text-3xl md:text-4xl font-semibold stat-number" data-target="200" data-suffix="+">0</div>
                <div className="mt-1 font-body text-sm text-[rgba(247,245,241,0.5)]">Cities</div>
              </div>
              <div className="reveal-up">
                <div ref={stat3Ref} className="font-display text-3xl md:text-4xl font-semibold stat-number" data-target="28" data-suffix="">0</div>
                <div className="mt-1 font-body text-sm text-[rgba(247,245,241,0.5)]">States</div>
              </div>
            </div>
            <div className="mt-10 reveal-up">
              <a href="#contact" className="magnetic-btn border border-[rgba(247,245,241,0.3)] text-ivory font-body text-sm font-medium px-7 py-3.5 rounded-full hover:bg-ivory hover:text-ind-green transition-colors duration-400 interactive-el cta-el inline-block mb-16">
                <span className="relative z-10">Become a Dealer</span>
              </a>
            </div>
          </div>
        </div>
        
        {/* Adhunik Parivar Gallery */}
        <div className="mt-20 pt-20 border-t border-[rgba(247,245,241,0.2)]">
          <div className="text-center mb-12">
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-ivory reveal-up">The Adhunik Parivar</h3>
            <p className="mt-4 font-body text-base text-[rgba(247,245,241,0.7)] max-w-2xl mx-auto reveal-up">
              We believe in growing together. Our dealer network is our extended family, and we celebrate our shared success through exclusive domestic and international trips.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-xl overflow-hidden reveal-up group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src="/images/catalog/page-38.jpg" alt="Bali Dealer Trip" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <span className="font-display text-xl font-medium text-white">Bali Trip</span>
                </div>
              </div>
            </div>
            
            <div className="rounded-xl overflow-hidden reveal-up group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src="/images/catalog/page-39.jpg" alt="Uttarakhand Dealer Trip" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <span className="font-display text-xl font-medium text-white">Uttarakhand Trip</span>
                </div>
              </div>
            </div>
            
            <div className="rounded-xl overflow-hidden reveal-up group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src="/images/catalog/page-40.jpg" alt="Goa Dealer Trip" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <span className="font-display text-xl font-medium text-white">Goa Trip</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
