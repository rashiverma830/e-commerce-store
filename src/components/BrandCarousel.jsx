import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const brands = [
  "LOUIS VUITTON",
  "DIOR",
  "GUCCI",
  "PRADA",
  "CHANEL",
  "ZARA",
  "COS",
  "FARFETCH"
];

export function BrandCarousel() {
  const container = useRef(null);
  const marqueeRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    // Fade in when section enters viewport
    gsap.from(container.current, {
      opacity: 0,
      y: 50,
      duration: 1.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container.current,
        start: 'top 85%',
      }
    });

    // We must wait until the DOM size is finalized to calculate correctly
    // or just use xPercent which handles resizing naturally in most cases.
    // However, for infinite loop, we move the container left by exactly the width of one list.
    const tl = gsap.timeline({ repeat: -1 });
    
    // We get the exact pixel width of the first block
    let contentWidth = contentRef.current.offsetWidth;
    
    tl.to(marqueeRef.current, {
      x: -contentWidth,
      duration: 30, // Slow and smooth luxury pace
      ease: "none",
    });

    // Pause on hover
    const marquee = marqueeRef.current;
    const pause = () => tl.pause();
    const resume = () => tl.resume();
    
    marquee.addEventListener("mouseenter", pause);
    marquee.addEventListener("mouseleave", resume);

    // Handle Resize
    const onResize = () => {
      const progress = tl.progress();
      tl.progress(0);
      contentWidth = contentRef.current.offsetWidth;
      tl.progress(progress);
      
      tl.clear();
      tl.to(marqueeRef.current, {
        x: -contentWidth,
        duration: 30,
        ease: "none",
      });
    };
    
    window.addEventListener('resize', onResize);

    return () => {
      marquee.removeEventListener("mouseenter", pause);
      marquee.removeEventListener("mouseleave", resume);
      window.removeEventListener('resize', onResize);
    };
  }, { scope: container });

  return (
    <section ref={container} className="py-24 bg-white overflow-hidden border-t border-b border-black/5 dark:bg-[#0a0a0a] dark:border-white/5">
      <div className="text-center mb-16">
        <h2 className="text-xs md:text-sm font-sans tracking-[0.3em] text-black/60 dark:text-white/60 uppercase">
          Curated Brands
        </h2>
      </div>
      
      <div className="relative flex w-full overflow-hidden">
        {/* Gradient Fading Edges for that premium look */}
        <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-white to-transparent dark:from-[#0a0a0a] z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-white to-transparent dark:from-[#0a0a0a] z-10 pointer-events-none"></div>

        <div ref={marqueeRef} className="flex whitespace-nowrap items-center w-max">
          {/* We duplicate the content block for a seamless scroll */}
          {[...Array(2)].map((_, i) => (
            <div 
              key={i} 
              ref={i === 0 ? contentRef : null} 
              className="flex items-center space-x-16 md:space-x-32 pr-16 md:pr-32"
            >
              {brands.map((brand, idx) => (
                <span 
                  key={idx} 
                  className="text-4xl md:text-6xl font-serif font-light text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-all duration-500 hover:scale-[1.03] cursor-crosshair inline-block select-none"
                >
                  {brand}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
