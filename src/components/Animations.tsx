'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useReveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.batch('.reveal-up', {
        start: 'top 88%',
        onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.05 }),
        once: true
      });

      ScrollTrigger.batch('.img-reveal', {
        start: 'top 80%',
        onEnter: batch => gsap.to(batch, { clipPath: 'inset(0% 0 0 0)', duration: 0.8, ease: 'power3.out', stagger: 0.05 }),
        once: true
      });
      
      ScrollTrigger.batch('.scale-in', {
        start: 'top 85%',
        onEnter: batch => gsap.to(batch, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out', stagger: 0.05 }),
        once: true
      });

      ScrollTrigger.batch('.divider-line', {
        start: 'top 85%',
        onEnter: batch => gsap.fromTo(batch, 
          { transformOrigin: 'left', scaleX: 0 },
          { scaleX: 1, duration: 0.8, ease: 'power3.out', stagger: 0.05 }
        ),
        once: true
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      ScrollTrigger.batch('.reveal-up', {
        start: 'top 88%',
        onEnter: batch => {
          gsap.set(batch, { y: 0 });
          gsap.to(batch, { opacity: 1, duration: 0.5, ease: 'power2.out' });
        },
        once: true
      });

      ScrollTrigger.batch('.img-reveal', {
        start: 'top 80%',
        onEnter: batch => gsap.to(batch, { clipPath: 'inset(0% 0 0 0)', duration: 0.5, ease: 'power2.out' }),
        once: true
      });
      
      ScrollTrigger.batch('.scale-in', {
        start: 'top 85%',
        onEnter: batch => {
          gsap.set(batch, { scale: 1 });
          gsap.to(batch, { opacity: 1, duration: 0.5, ease: 'power2.out' });
        },
        once: true
      });

      ScrollTrigger.batch('.divider-line', {
        start: 'top 85%',
        onEnter: batch => {
          gsap.set(batch, { transformOrigin: 'left' });
          gsap.to(batch, { scaleX: 1, duration: 0.5, ease: 'power2.out' });
        },
        once: true
      });
    });

    return () => mm.revert();

  }, []);
}

import { forwardRef } from 'react';

export const AnimatedSection = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className = '', ...props }, ref) => {
    useReveal();
    return (
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    );
  }
);
AnimatedSection.displayName = 'AnimatedSection';
