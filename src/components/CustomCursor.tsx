'use client';

import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let cx = 0, cy = 0, rx = 0, ry = 0;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
    };

    const updateCursor = () => {
      rx += (cx - rx) * 0.15;
      ry += (cy - ry) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(updateCursor);
    };

    window.addEventListener('mousemove', onMouseMove);
    animationFrameId = requestAnimationFrame(updateCursor);

    const interactiveEls = document.querySelectorAll('.interactive-el');
    const ctaEls = document.querySelectorAll('.cta-el');

    const handleHover = () => {
      dotRef.current?.classList.add('hovering');
      ringRef.current?.classList.add('hovering');
    };
    const handleLeave = () => {
      dotRef.current?.classList.remove('hovering');
      ringRef.current?.classList.remove('hovering');
    };
    
    const handleCtaHover = () => {
      dotRef.current?.classList.add('cta-hover');
      ringRef.current?.classList.add('cta-hover');
    };
    const handleCtaLeave = () => {
      dotRef.current?.classList.remove('cta-hover');
      ringRef.current?.classList.remove('cta-hover');
    };

    // Need a MutationObserver or just let elements manage their own hover events, 
    // but a global delegated approach is easier for dynamically loaded content in React.
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.cta-el')) {
        handleCtaHover();
      } else if (target.closest('.interactive-el')) {
        handleHover();
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.cta-el')) {
        handleCtaLeave();
      } else if (target.closest('.interactive-el')) {
        handleLeave();
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot hidden md:block" ref={dotRef}></div>
      <div className="cursor-ring hidden md:block" ref={ringRef}></div>
    </>
  );
}
