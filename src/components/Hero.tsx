'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const chairRef = useRef<HTMLImageElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let mm = gsap.matchMedia(heroRef);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Intro animations
      gsap.to('.hero-word-inner', {
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.05,
        delay: 0.1
      });

      gsap.to('.hero-fade-in', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.08,
        delay: 0.3
      });

      // Blob animations
      if (blob1Ref.current && blob2Ref.current && blob3Ref.current) {
        gsap.to(blob1Ref.current, {
          x: '20vw',
          y: '10vh',
          duration: 15,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        });
        gsap.to(blob2Ref.current, {
          x: '-20vw',
          y: '20vh',
          duration: 18,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        });
        gsap.to(blob3Ref.current, {
          x: '10vw',
          y: '-20vh',
          duration: 20,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        });
      }

      // Floating animation for chair
      if (chairRef.current) {
        // Base floating animation
        gsap.to(chairRef.current, {
          y: -15,
          duration: 2.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        });

        // Scroll parallax for chair
        gsap.to(chairRef.current, {
          yPercent: 30,
          scale: 0.9,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          }
        });
      }

      // Scroll parallax for text
      gsap.to('.hero-text-content', {
        yPercent: -40,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });

      // 3D Tilt interaction
      const handleMouseMove = (e: MouseEvent) => {
        if (!chairRef.current) return;
        
        const { innerWidth, innerHeight } = window;
        const x = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
        const y = (e.clientY / innerHeight - 0.5) * 2; // -1 to 1
        
        gsap.to(chairRef.current, {
          rotationY: x * 15,
          rotationX: -y * 15,
          ease: 'power2.out',
          duration: 0.5,
          transformPerspective: 1000,
          transformOrigin: "center center"
        });
      };
      
      const handleMouseLeave = () => {
        if (!chairRef.current) return;
        gsap.to(chairRef.current, {
          rotationY: 0,
          rotationX: 0,
          ease: 'power3.out',
          duration: 1
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      };
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      // Intro animations - only fade in, no translate
      gsap.to('.hero-word-inner', {
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.05,
      });

      gsap.to('.hero-fade-in', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.05,
      });

      // Simple fade out on scroll, no parallax
      gsap.to('.hero-text-content', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={heroRef} id="hero" className="relative h-screen w-full overflow-hidden bg-ivory pt-24 md:pt-32">
      {/* Mesh Gradient Blobs */}
      <div ref={blob1Ref} className="absolute top-0 left-[-10%] w-[60vw] h-[60vw] bg-ind-green/10 rounded-full blur-[100px] pointer-events-none mix-blend-multiply"></div>
      <div ref={blob2Ref} className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-bronze/10 rounded-full blur-[100px] pointer-events-none mix-blend-multiply"></div>
      <div ref={blob3Ref} className="absolute top-[20%] right-[20%] w-[40vw] h-[40vw] bg-[#6B8E23]/10 rounded-full blur-[100px] pointer-events-none mix-blend-multiply"></div>

      {/* Texture Layer */}
      <div className="absolute inset-0 w-full h-full bg-noise opacity-[0.04] mix-blend-overlay pointer-events-none z-10"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 h-full flex flex-col lg:flex-row items-center gap-12 pb-12 lg:pb-24 relative z-20">
        
        {/* Left: Typography */}
        <div className="hero-text-content w-full lg:w-1/2 z-10 pt-10 lg:pt-0">
          <h1 className="font-display text-[52px] md:text-[80px] lg:text-[96px] xl:text-[112px] font-semibold leading-[0.9] tracking-tight text-graphite">
            <span className="inline-block overflow-hidden pb-2"><span className="hero-word-inner inline-block translate-y-[110%]">Engineered</span></span><br />
            <span className="inline-block overflow-hidden pb-2"><span className="hero-word-inner inline-block translate-y-[110%]">for modern</span></span><br />
            <span className="inline-block overflow-hidden pb-2"><span className="hero-word-inner inline-block translate-y-[110%] text-ind-green">living.</span></span>
          </h1>
          <div className="mt-8 md:mt-10 max-w-md opacity-0 translate-y-4 hero-fade-in">
            <p className="font-body text-lg text-slate leading-relaxed">
              Designed for durability and delivered at scale. High-grade polymer furniture built for the contemporary Indian landscape.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4 opacity-0 translate-y-4 hero-fade-in">
            <a href="#products" className="magnetic-btn bg-ind-green text-ivory font-body text-sm font-medium px-8 py-4 rounded-full interactive-el cta-el hover:bg-graphite transition-colors duration-400">
              <span className="relative z-10">Explore Products</span>
            </a>
          </div>
        </div>

        {/* Right: Floating Chair */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative flex items-center justify-center pointer-events-none">
          <img 
            ref={chairRef}
            src="/images/hero-chair-isolated.png" 
            alt="Finished Plastic Chair" 
            className="w-full h-full object-contain scale-[1.15] lg:scale-[1.25] drop-shadow-[0_30px_60px_rgba(0,0,0,0.15)] opacity-0 translate-y-8 hero-fade-in"
          />
        </div>
      </div>
    </section>
  );
}
