'use client';

import { AnimatedSection } from './Animations';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function Manufacturing() {
  const stat1Ref = useRef<HTMLDivElement>(null);
  const stat2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    [stat1Ref, stat2Ref].forEach(ref => {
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
    <AnimatedSection className="py-24 md:py-32 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze reveal-up inline-block">Manufacturing Excellence</span>
            <h2 className="mt-6 font-display text-3xl md:text-5xl lg:text-[56px] font-semibold leading-[1] tracking-tight text-graphite split-reveal">
              Built at scale.<br />Engineered to last.
            </h2>
            <p className="mt-8 font-body text-base md:text-lg text-slate leading-relaxed max-w-lg reveal-up">
              Our manufacturing facility houses advanced injection moulding machines capable of producing tens of thousands of furniture pieces every month. Every stage — from raw material handling to final dispatch — is controlled, measured, and optimized for consistency.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="reveal-up">
                <div ref={stat1Ref} className="font-display text-3xl md:text-4xl font-semibold text-graphite stat-number" data-target="50000" data-suffix="+">0</div>
                <div className="mt-1 font-body text-sm text-slate">Pieces per month</div>
              </div>
              <div className="reveal-up">
                <div ref={stat2Ref} className="font-display text-3xl md:text-4xl font-semibold text-graphite stat-number" data-target="200" data-suffix="+">0</div>
                <div className="mt-1 font-body text-sm text-slate">Product variants</div>
              </div>
            </div>
          </div>
          <div className="relative img-reveal">
            <div className="aspect-[4/5] bg-[#E8E5DF] rounded-sm overflow-hidden">
              <img 
                src="/images/factory-floor.png" 
                alt="Adhunik Manufacturing Floor" 
                className="w-full h-full object-cover grayscale-[20%] contrast-105"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-ind-green text-ivory p-6 md:p-8 rounded-sm scale-in">
              <div className="font-display text-2xl md:text-3xl font-semibold">100,000</div>
              <div className="font-body text-sm opacity-80 mt-1">sq. ft. manufacturing facility</div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
