'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Infinite rotation for the logo
    if (logoRef.current) {
      gsap.to(logoRef.current, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "linear"
      });
    }

    const nav = navRef.current;
    if (!nav) return;

    ScrollTrigger.create({
      start: 80,
      onUpdate: (self) => {
        if (self.direction === 1 && self.scroll() > 80) {
          gsap.to(nav, {
            backgroundColor: 'rgba(247,245,241,0.95)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid #D7D4CF',
            duration: 0.3,
            ease: 'power2.out',
          });
        } else if (self.scroll() <= 80) {
          gsap.to(nav, {
            backgroundColor: 'transparent',
            backdropFilter: 'blur(0px)',
            borderBottom: '1px solid transparent',
            duration: 0.3,
            ease: 'power2.out',
          });
        }
      },
    });
  }, []);

  useEffect(() => {
    // Magnetic Button Effect
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    const handleMouseMove = (e: MouseEvent) => {
      const btn = e.currentTarget as HTMLElement;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.2, y: y * 0.2, duration: 0.3, ease: 'power2.out' });
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const btn = e.currentTarget as HTMLElement;
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'power3.out' });
    };

    magneticBtns.forEach((btn) => {
      btn.addEventListener('mousemove', handleMouseMove as EventListener);
      btn.addEventListener('mouseleave', handleMouseLeave as EventListener);
    });

    return () => {
      magneticBtns.forEach((btn) => {
        btn.removeEventListener('mousemove', handleMouseMove as EventListener);
        btn.removeEventListener('mouseleave', handleMouseLeave as EventListener);
      });
    };
  }, []);

  return (
    <>
      <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 transition-all duration-500">
        <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20 md:h-24">
            <Link href="/" className="font-display font-bold text-lg md:text-xl tracking-tight text-graphite interactive-el flex items-center gap-2 group">
              <svg ref={logoRef} width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-ind-green">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Adhunik<span className="text-ind-green">.</span></span>
            </Link>
            <div className="hidden lg:flex items-center gap-10">
              <Link href="#manufacturing" className="nav-link font-body text-sm font-medium text-slate hover:text-graphite transition-colors interactive-el">Manufacturing</Link>
              <Link href="#products" className="nav-link font-body text-sm font-medium text-slate hover:text-graphite transition-colors interactive-el">Products</Link>
              <Link href="#infrastructure" className="nav-link font-body text-sm font-medium text-slate hover:text-graphite transition-colors interactive-el">Infrastructure</Link>
              <Link href="#industries" className="nav-link font-body text-sm font-medium text-slate hover:text-graphite transition-colors interactive-el">Industries</Link>
              <Link href="/contact" className="nav-link font-body text-sm font-medium text-slate hover:text-graphite transition-colors interactive-el">Contact</Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/contact" className="hidden md:inline-flex magnetic-btn bg-ind-green text-ivory font-body text-sm font-medium px-6 py-3 rounded-full interactive-el cta-el">
                <span className="relative z-10">Partner With Us</span>
              </Link>
              <button
                ref={menuBtnRef}
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col gap-1.5 p-2 interactive-el"
                aria-label="Menu"
              >
                <span className={cn("block w-6 h-[1.5px] bg-graphite transition-all duration-300", menuOpen && "rotate-45 translate-y-[3.75px]")}></span>
                <span className={cn("block w-6 h-[1.5px] bg-graphite transition-all duration-300", menuOpen && "-rotate-45 -translate-y-[3.75px]")}></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={cn("fixed inset-0 bg-ivory z-40 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]", menuOpen ? "translate-y-0" : "-translate-y-full")}>
        <div className="flex flex-col justify-center h-full px-8">
          <div className="space-y-6">
            <Link href="#manufacturing" onClick={() => setMenuOpen(false)} className="block font-display text-4xl font-semibold text-graphite">Manufacturing</Link>
            <Link href="#products" onClick={() => setMenuOpen(false)} className="block font-display text-4xl font-semibold text-graphite">Products</Link>
            <Link href="#infrastructure" onClick={() => setMenuOpen(false)} className="block font-display text-4xl font-semibold text-graphite">Infrastructure</Link>
            <Link href="#industries" onClick={() => setMenuOpen(false)} className="block font-display text-4xl font-semibold text-graphite">Industries</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="block font-display text-4xl font-semibold text-graphite">Contact</Link>
          </div>
          <div className="mt-16 pt-8 border-t border-bdr">
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="inline-flex bg-ind-green text-ivory font-body text-sm font-medium px-6 py-3 rounded-full">
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
