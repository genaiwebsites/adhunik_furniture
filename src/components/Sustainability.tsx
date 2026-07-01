'use client';

import { AnimatedSection } from './Animations';

export function Sustainability() {
  return (
    <AnimatedSection className="py-24 md:py-32 lg:py-40 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze reveal-up inline-block">Sustainability</span>
            <h2 className="mt-4 font-display text-3xl md:text-5xl font-semibold leading-[1] tracking-tight text-graphite split-reveal">
              Responsible manufacturing.
            </h2>
          </div>
          <div className="space-y-6">
            <p className="font-body text-base md:text-lg text-slate leading-relaxed reveal-up">
              Plastic furniture, when manufactured responsibly, is inherently sustainable. Our products are 100% recyclable, require no natural wood, and last for years — reducing replacement cycles and waste.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 reveal-up">
                <div className="w-1.5 h-1.5 rounded-full bg-ind-green mt-2.5 shrink-0"></div>
                <p className="font-body text-sm text-graphite leading-relaxed">100% recyclable polypropylene — no mixed-material complications</p>
              </div>
              <div className="flex items-start gap-4 reveal-up">
                <div className="w-1.5 h-1.5 rounded-full bg-ind-green mt-2.5 shrink-0"></div>
                <p className="font-body text-sm text-graphite leading-relaxed">Zero deforestation — no wood or natural fibre input</p>
              </div>
              <div className="flex items-start gap-4 reveal-up">
                <div className="w-1.5 h-1.5 rounded-full bg-ind-green mt-2.5 shrink-0"></div>
                <p className="font-body text-sm text-graphite leading-relaxed">Optimised moulding processes minimise material waste</p>
              </div>
              <div className="flex items-start gap-4 reveal-up">
                <div className="w-1.5 h-1.5 rounded-full bg-ind-green mt-2.5 shrink-0"></div>
                <p className="font-body text-sm text-graphite leading-relaxed">Durable products reduce replacement frequency and landfill burden</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
