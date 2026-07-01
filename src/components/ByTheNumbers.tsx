'use client';

import { AnimatedSection } from './Animations';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ByTheNumbers() {
  const stat1Ref = useRef<HTMLDivElement>(null);
  const stat2Ref = useRef<HTMLDivElement>(null);
  const stat3Ref = useRef<HTMLDivElement>(null);
  const stat4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    [stat1Ref, stat2Ref, stat3Ref, stat4Ref].forEach(ref => {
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
    <AnimatedSection className="py-24 md:py-32 lg:py-40 bg-ivory">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-16 md:mb-20">
          <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze reveal-up inline-block">By The Numbers</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-semibold leading-[1] tracking-tight text-graphite split-reveal">
            Production at scale.
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-bdr rounded-sm overflow-hidden border border-bdr">
          <div className="bg-ivory p-8 md:p-10 lg:p-12 text-center reveal-up">
            <div ref={stat1Ref} className="font-display text-4xl md:text-5xl lg:text-[56px] font-semibold text-graphite stat-number" data-target="50000" data-suffix="+">0</div>
            <div className="mt-3 font-body text-sm text-slate">Pieces manufactured monthly</div>
          </div>
          <div className="bg-ivory p-8 md:p-10 lg:p-12 text-center reveal-up">
            <div ref={stat2Ref} className="font-display text-4xl md:text-5xl lg:text-[56px] font-semibold text-graphite stat-number" data-target="100000" data-suffix="">0</div>
            <div className="mt-3 font-body text-sm text-slate">Sq. ft. manufacturing area</div>
          </div>
          <div className="bg-ivory p-8 md:p-10 lg:p-12 text-center reveal-up">
            <div ref={stat3Ref} className="font-display text-4xl md:text-5xl lg:text-[56px] font-semibold text-graphite stat-number" data-target="500" data-suffix="+">0</div>
            <div className="mt-3 font-body text-sm text-slate">Dealer network partners</div>
          </div>
          <div className="bg-ivory p-8 md:p-10 lg:p-12 text-center reveal-up">
            <div ref={stat4Ref} className="font-display text-4xl md:text-5xl lg:text-[56px] font-semibold text-graphite stat-number" data-target="200" data-suffix="+">0</div>
            <div className="mt-3 font-body text-sm text-slate">Cities served across India</div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
