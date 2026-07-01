'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const colsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (footerRef.current && colsRef.current.length > 0) {
      gsap.fromTo(colsRef.current, 
        { opacity: 0, y: 30 },
        {
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          }
        }
      );
    }
  }, []);

  return (
    <footer ref={footerRef} className="py-16 md:py-20 border-t border-bdr bg-ivory relative overflow-hidden">
      
      {/* Background SVG Watermark */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center overflow-hidden">
        <svg width="120%" height="120%" viewBox="0 0 100 100" fill="none" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4"/>
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4"/>
          <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4"/>
          <path d="M10 50L90 50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4"/>
          <path d="M50 10L50 90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4"/>
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          
          <div className="lg:col-span-1" ref={(el) => { if(el) colsRef.current[0] = el; }}>
            <div className="font-display font-bold text-xl tracking-tight text-graphite flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-ind-green">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Adhunik<span className="text-ind-green">.</span></span>
            </div>
            <p className="mt-4 font-body text-sm text-slate leading-relaxed max-w-xs">
              India's premium plastic furniture manufacturer. Designed, engineered, and delivered at scale.
            </p>
            <div className="mt-6 font-body text-sm text-slate space-y-2">
              <p>Reino Infra Developers, Gadi Srirampur,<br/>Mohanpur, Giridih - 815301</p>
              <p className="text-ind-green">7779996235 | 8599999777</p>
            </div>
          </div>
          
          <div ref={(el) => { if(el) colsRef.current[1] = el; }}>
            <div className="font-body text-xs font-medium uppercase tracking-[0.15em] text-slate mb-4">Products</div>
            <div className="space-y-3">
              {['Chairs', 'Tables', 'Storage', 'Kids Furniture', 'Outdoor', 'Institutional'].map(item => (
                <Link key={item} href="#" className="block font-body text-sm text-graphite hover:text-bronze transition-colors interactive-el">{item}</Link>
              ))}
            </div>
          </div>
          
          <div ref={(el) => { if(el) colsRef.current[2] = el; }}>
            <div className="font-body text-xs font-medium uppercase tracking-[0.15em] text-slate mb-4">Company</div>
            <div className="space-y-3">
              <Link href="#manufacturing" className="block font-body text-sm text-graphite hover:text-bronze transition-colors interactive-el">Manufacturing</Link>
              <Link href="#infrastructure" className="block font-body text-sm text-graphite hover:text-bronze transition-colors interactive-el">Infrastructure</Link>
              <Link href="#industries" className="block font-body text-sm text-graphite hover:text-bronze transition-colors interactive-el">Industries</Link>
              <Link href="#" className="block font-body text-sm text-graphite hover:text-bronze transition-colors interactive-el">Dealer Network</Link>
              <Link href="/contact" className="block font-body text-sm text-graphite hover:text-bronze transition-colors interactive-el">Contact</Link>
            </div>
          </div>
          
          <div ref={(el) => { if(el) colsRef.current[3] = el; }}>
            <div className="font-body text-xs font-medium uppercase tracking-[0.15em] text-slate mb-4">Connect</div>
            <div className="space-y-3">
              {['LinkedIn', 'Instagram', 'Facebook', 'YouTube'].map(item => (
                <Link key={item} href="#" className="block font-body text-sm text-graphite hover:text-bronze transition-colors interactive-el">{item}</Link>
              ))}
            </div>
          </div>
          
        </div>
        
        <div className="mt-16 pt-8 border-t border-bdr flex flex-col md:flex-row justify-between items-center gap-4 relative z-10" ref={(el) => { if(el) colsRef.current[4] = el; }}>
          <div className="font-body text-xs text-slate">© {new Date().getFullYear()} Adhunik Furniture. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="#" className="font-body text-xs text-slate hover:text-graphite transition-colors interactive-el">Privacy Policy</Link>
            <Link href="#" className="font-body text-xs text-slate hover:text-graphite transition-colors interactive-el">Terms of Service</Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
