import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function Preloader({ onComplete }) {
  const container = useRef();
  const textRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: onComplete
    });

    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    })
    .to(textRef.current, {
      opacity: 0,
      y: -30,
      duration: 0.8,
      ease: "power3.inOut",
      delay: 0.5
    })
    .to(container.current, {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut"
    });

  }, [onComplete]);

  return (
    <div 
      ref={container} 
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950 text-white"
    >
      <div 
        ref={textRef} 
        className="opacity-0 translate-y-10 text-4xl md:text-6xl font-serif italic tracking-widest uppercase"
      >
        Luxe
      </div>
    </div>
  );
}
