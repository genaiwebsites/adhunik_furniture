'use client';

import { AnimatedSection } from './Animations';
import { Sun, Leaf, Feather, ShieldCheck, MapPin, Anchor, Award } from 'lucide-react';

export function WhyAdhunik() {
  return (
    <AnimatedSection className="py-24 md:py-32 lg:py-40 bg-ivory">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze reveal-up inline-block">Why Adhunik</span>
            <h2 className="mt-4 font-display text-3xl md:text-5xl font-semibold leading-[1] tracking-tight text-graphite split-reveal">
              What sets us apart.
            </h2>
            <div className="mt-6 flex flex-wrap justify-center items-center gap-4 reveal-up">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-sm font-semibold text-graphite border border-bdr">
                <Award size={16} className="text-ind-green" /> ISO 9001:2015 Certified
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-sm font-semibold text-graphite border border-bdr">
                <Award size={16} className="text-ind-green" /> ISO 14001:2015 Certified
              </span>
            </div>
          </div>

          {/* Quality Badges Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-16 md:mb-20">
            {[
              { icon: Sun, label: 'UV Protection' },
              { icon: Leaf, label: 'Eco Friendly' },
              { icon: Feather, label: 'Light Weight' },
              { icon: ShieldCheck, label: 'Non Toxic' },
              { icon: MapPin, label: 'Make In India' },
              { icon: Anchor, label: 'Highly Durable' }
            ].map((badge, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center p-6 bg-white border border-bdr rounded-2xl reveal-up hover:border-ind-green transition-colors duration-300">
                <badge.icon size={32} className="text-ind-green mb-3" strokeWidth={1.5} />
                <span className="font-display font-medium text-graphite">{badge.label}</span>
              </div>
            ))}
          </div>

          <div className="space-y-0">
            {[
              { title: 'Manufacturing Control', desc: 'Complete in-house production — from mould design to final dispatch. No outsourcing of core manufacturing processes.' },
              { title: 'Material Precision', desc: 'High-grade polypropylene processed under controlled conditions. Every batch tested for consistency before production.' },
              { title: 'Production Scale', desc: 'Capacity to deliver large-volume orders with consistent quality. Built to serve institutional and government procurement at scale.' },
              { title: 'Product Range', desc: 'Over 200 product variants across chairs, tables, storage, kids furniture, outdoor, and institutional categories.' },
              { title: 'Distribution Network', desc: 'Established dealer and distributor network spanning 200+ cities. Reliable supply chain with nationwide reach.' },
              { title: 'Continuous Innovation', desc: 'Dedicated focus on new product development, mould technology upgrades, and process optimization.' }
            ].map((item, idx) => (
              <div key={idx} className={`py-8 border-t border-bdr flex flex-col md:flex-row md:items-baseline gap-2 md:gap-12 reveal-up ${idx === 5 ? 'border-b' : ''}`}>
                <span className="font-display text-sm font-medium text-slate shrink-0 w-48">{item.title}</span>
                <p className="font-body text-base md:text-lg text-graphite leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
