import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    
    // Set initial position
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    
    let mouseX = 0;
    let mouseY = 0;
    
    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: "power2.out",
      });
    };
    
    const onMouseEnter = () => {
      gsap.to(cursor, { scale: 2.5, opacity: 0.5, duration: 0.3, ease: "power2.out" });
    };
    
    const onMouseLeave = () => {
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
    };

    window.addEventListener('mousemove', onMouseMove);
    
    // Add hover effect to links and buttons
    const interactables = document.querySelectorAll('a, button, input, [role="button"], .hover-target');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  return (
    <div 
      ref={cursorRef} 
      className="fixed top-0 left-0 w-4 h-4 bg-slate-900 dark:bg-white rounded-full mix-blend-difference pointer-events-none z-[9999]"
    />
  );
}
