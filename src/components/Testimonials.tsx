'use client';

import { AnimatedSection } from './Animations';

export function Testimonials() {
  return (
    <AnimatedSection className="py-24 md:py-32 lg:py-40 bg-ivory">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-16 md:mb-20">
          <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze reveal-up inline-block">From Our Partners</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-semibold leading-[1] tracking-tight text-graphite split-reveal">
            Trusted across India.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="reveal-up">
            <div className="font-display text-[120px] leading-[0.8] text-bdr">"</div>
            <p className="font-body text-base text-graphite leading-relaxed -mt-8">
              We've been distributing Adhunik products for over a decade. The consistency in quality and the range of products make it easy to serve different customer segments from a single brand.
            </p>
            <div className="mt-8 pt-6 border-t border-bdr">
              <div className="font-body text-sm font-medium text-graphite">Rajesh Mehta</div>
              <div className="font-body text-sm text-slate">Distributor, Rajasthan</div>
            </div>
          </div>
          <div className="reveal-up">
            <div className="font-display text-[120px] leading-[0.8] text-bdr">"</div>
            <p className="font-body text-base text-graphite leading-relaxed -mt-8">
              For our school furniture procurement, we needed a manufacturer who could deliver 5,000 chairs within a deadline. Adhunik delivered on time, with uniform quality across the entire batch.
            </p>
            <div className="mt-8 pt-6 border-t border-bdr">
              <div className="font-body text-sm font-medium text-graphite">Priya Sharma</div>
              <div className="font-body text-sm text-slate">Procurement Head, Delhi Public School Group</div>
            </div>
          </div>
          <div className="reveal-up">
            <div className="font-display text-[120px] leading-[0.8] text-bdr">"</div>
            <p className="font-body text-base text-graphite leading-relaxed -mt-8">
              We furnished an entire 200-room hotel project with Adhunik's outdoor and dining range. The products have held up remarkably well through two years of continuous commercial use.
            </p>
            <div className="mt-8 pt-6 border-t border-bdr">
              <div className="font-body text-sm font-medium text-graphite">Vikram Patel</div>
              <div className="font-body text-sm text-slate">Interior Contractor, Gujarat</div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
