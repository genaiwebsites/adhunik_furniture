'use client';

import { AnimatedSection } from './Animations';

export function Contact() {
  return (
    <AnimatedSection className="py-24 md:py-32 lg:py-40 bg-ivory" id="contact">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="bg-graphite rounded-sm p-10 md:p-16 lg:p-24 text-ivory relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03]" style={{ background: 'linear-gradient(to left, #F7F5F1, transparent)' }}></div>
          <div className="relative z-10 max-w-2xl">
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze reveal-up inline-block">Get In Touch</span>
            <h2 className="mt-6 font-display text-3xl md:text-5xl lg:text-[56px] font-semibold leading-[1] tracking-tight split-reveal">
              Let's discuss your requirements.
            </h2>
            <p className="mt-6 font-body text-base md:text-lg text-[rgba(247,245,241,0.6)] leading-relaxed reveal-up">
              Whether you're a distributor, institutional buyer, or procurement team — we're equipped to handle orders at any scale. Reach out and our team will respond within 24 hours.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 reveal-up">
              <a href="mailto:info@adhunikfurniture.in" className="magnetic-btn bg-ivory text-graphite font-body text-sm font-medium px-7 py-3.5 rounded-full hover:bg-bronze hover:text-ivory transition-colors duration-400 interactive-el cta-el">
                <span className="relative z-10">Contact Us</span>
              </a>
              <a href="tel:+919876543210" className="magnetic-btn border border-[rgba(247,245,241,0.2)] text-ivory font-body text-sm font-medium px-7 py-3.5 rounded-full hover:border-ivory transition-colors duration-400 interactive-el">
                <span className="relative z-10">Call Now</span>
              </a>
            </div>
            <div className="mt-12 pt-8 border-t border-[rgba(247,245,241,0.1)] grid sm:grid-cols-3 gap-6 reveal-up">
              <div>
                <div className="font-body text-xs text-[rgba(247,245,241,0.4)] uppercase tracking-wider">Email</div>
                <div className="mt-1 font-body text-sm text-ivory">info@adhunikfurniture.in</div>
              </div>
              <div>
                <div className="font-body text-xs text-[rgba(247,245,241,0.4)] uppercase tracking-wider">Phone</div>
                <div className="mt-1 font-body text-sm text-ivory">+91 98765 43210</div>
              </div>
              <div>
                <div className="font-body text-xs text-[rgba(247,245,241,0.4)] uppercase tracking-wider">Location</div>
                <div className="mt-1 font-body text-sm text-ivory">Industrial Area, India</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
