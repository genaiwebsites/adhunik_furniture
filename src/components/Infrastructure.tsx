'use client';

import { AnimatedSection } from './Animations';

export function Infrastructure() {
  return (
    <AnimatedSection className="py-24 md:py-32 lg:py-40 bg-white" id="infrastructure">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4 img-reveal">
            <div className="aspect-[3/4] bg-[#E8E5DF] rounded-sm overflow-hidden">
              <img src="/images/factory-exterior.png" alt="Factory Exterior" className="w-full h-full object-cover grayscale-[20%] contrast-105" />
            </div>
            <div className="aspect-[3/4] bg-[#E8E5DF] rounded-sm overflow-hidden mt-12">
              <img src="/images/warehouse.png" alt="Warehouse" className="w-full h-full object-cover grayscale-[20%] contrast-105" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze reveal-up inline-block">Infrastructure</span>
            <h2 className="mt-6 font-display text-3xl md:text-5xl lg:text-[56px] font-semibold leading-[1] tracking-tight text-graphite split-reveal">
              A facility built for scale.
            </h2>
            <p className="mt-8 font-body text-base md:text-lg text-slate leading-relaxed reveal-up">
              Our integrated manufacturing campus brings every stage of production under one roof. From mould development and injection moulding to quality assurance and warehousing — the entire chain operates within a coordinated facility designed for output, consistency, and growth.
            </p>
            <div className="mt-10 space-y-4">
              <div className="flex items-start gap-4 reveal-up">
                <div className="w-1.5 h-1.5 rounded-full bg-ind-green mt-2.5 shrink-0"></div>
                <div className="font-body text-sm font-medium text-graphite">In-house mould development and maintenance</div>
              </div>
              <div className="flex items-start gap-4 reveal-up">
                <div className="w-1.5 h-1.5 rounded-full bg-ind-green mt-2.5 shrink-0"></div>
                <div className="font-body text-sm font-medium text-graphite">Multiple injection moulding production lines</div>
              </div>
              <div className="flex items-start gap-4 reveal-up">
                <div className="w-1.5 h-1.5 rounded-full bg-ind-green mt-2.5 shrink-0"></div>
                <div className="font-body text-sm font-medium text-graphite">Dedicated quality control laboratory</div>
              </div>
              <div className="flex items-start gap-4 reveal-up">
                <div className="w-1.5 h-1.5 rounded-full bg-ind-green mt-2.5 shrink-0"></div>
                <div className="font-body text-sm font-medium text-graphite">On-site warehousing and dispatch bay</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
