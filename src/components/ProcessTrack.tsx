'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatedSection } from './Animations';

const processes = [
  {
    step: '01',
    title: 'Raw Material Handling',
    desc: 'High-grade polypropylene and polymers are sourced, tested, and stored in controlled environments. Each batch is verified for material consistency before entering production.',
    image: '/images/raw-materials.png'
  },
  {
    step: '02',
    title: 'Mould Development',
    desc: 'Precision moulds are designed and developed in-house using advanced CAD/CAM systems. Each mould is engineered for accuracy, durability, and optimal material flow.',
    image: '/images/precision-moulds.png'
  },
  {
    step: '03',
    title: 'Injection Moulding',
    desc: 'Advanced injection moulding machines operate with precise temperature, pressure, and cycle controls. Each piece is moulded to exact specifications with consistent wall thickness and structural integrity.',
    image: '/images/injection-machine.png'
  },
  {
    step: '04',
    title: 'Quality Testing',
    desc: 'Every production batch undergoes rigorous quality checks — load testing, dimensional verification, surface inspection, and durability assessment before approval.',
    image: '/images/quality-lab.png'
  },
  {
    step: '05',
    title: 'Assembly & Packaging',
    desc: 'Products are assembled, cleaned, and packaged using standardized processes designed to prevent damage during transit. Stackable packaging optimizes container utilization.',
    image: '/images/packaging.png'
  },
  {
    step: '06',
    title: 'Nationwide Dispatch',
    desc: 'Finished goods move from our warehouse to a nationwide distribution network. Optimized logistics ensure timely delivery to dealers, institutions, and corporate buyers across India.',
    image: '/images/dispatch.png'
  }
];

export function ProcessTrack() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current) return;

    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.process-card') as HTMLElement[];
      
      cards.forEach((card, i) => {
        const inner = card.querySelector('.process-inner');
        if (!inner) return;
        
        // For every card except the last one, scale it down slightly when the NEXT card scrolls over it
        if (i < cards.length - 1) {
          gsap.to(inner, {
            scale: 0.9,
            opacity: 0.5,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <AnimatedSection className="process-section relative bg-ivory pt-24 pb-32" ref={containerRef}>
      <div className="process-header max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 mb-12">
        <span className="font-body text-sm font-medium text-slate reveal-up inline-block">The Process</span>
        <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1] tracking-tight text-graphite split-reveal max-w-2xl">
          From polymer to finished product.
        </h2>
      </div>
      
      <div className="relative w-full">
        {processes.map((proc, idx) => (
          <div 
            key={idx} 
            className="process-card sticky top-0 h-screen w-full flex items-center justify-center pt-24 pb-12"
          >
            <div className="process-inner w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 bg-white rounded-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] overflow-hidden min-h-[60vh] flex flex-col lg:flex-row">
              {/* Text Side */}
              <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <span className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-ivory drop-shadow-sm">{proc.step}</span>
                <h3 className="mt-4 font-display text-3xl md:text-4xl font-semibold text-graphite">{proc.title}</h3>
                <p className="mt-6 font-body text-lg text-slate leading-relaxed max-w-md">{proc.desc}</p>
              </div>
              
              {/* Image Side */}
              <div className="w-full lg:w-1/2 h-64 lg:h-auto bg-[#F0EFEA] relative">
                <img 
                  src={proc.image} 
                  alt={proc.title} 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
