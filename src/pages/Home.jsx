import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Features } from '../components/Features';
import { BrandCarousel } from '../components/BrandCarousel';
import { ServicesSection } from '../components/ServicesSection';
import { WardrobeOutfits } from '../components/WardrobeOutfits';

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const container = useRef();
  const horizontalSection = useRef();
  const horizontalWrapper = useRef();
  const [isFilmOpen, setIsFilmOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsFilmOpen(false);
    };
    if (isFilmOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFilmOpen]);

  useGSAP(() => {
    // Hero GSAP Animations (Pop-up & Reveal)
    const tl = gsap.timeline();
    tl.to('.hero-title', {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power4.out',
      delay: 0.2
    })
    .to('.hero-subtitle', {
      opacity: 1,
      duration: 1,
      ease: 'power2.out'
    }, "-=0.6")
    .to('.hero-buttons', {
      opacity: 1,
      y: -10,
      duration: 0.8,
      ease: 'power2.out'
    }, "-=0.8");

    // Parallax hero image
    gsap.to('.hero-image-inner', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Fade up texts
    gsap.utils.toArray('.fade-up').forEach((el) => {
      gsap.from(el, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%'
        }
      });
    });

    // Horizontal Scroll
    const sections = gsap.utils.toArray('.horizontal-panel');
    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: horizontalWrapper.current,
        pin: true,
        scrub: 1,
        snap: 1 / (sections.length - 1),
        end: () => "+=" + horizontalWrapper.current.offsetWidth
      }
    });
    
    // Asymmetrical Grid Image Parallax
    gsap.utils.toArray('.img-parallax').forEach((img) => {
      gsap.to(img, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

  }, { scope: container });

  return (
    <div ref={container} className="bg-white dark:bg-[#0a0a0a]">
      {/* Premium Hero Section */}
      <section className="hero-section relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=2000&q=80" 
            alt="Editorial Fashion" 
            className="hero-image-inner w-full h-[120%] object-cover opacity-80"
          />
        </div>
        
        <div className="relative z-20 w-full px-4 text-center mt-20">
          <div className="overflow-hidden mb-2">
             <h1 className="hero-title text-5xl md:text-8xl lg:text-[9rem] font-serif font-black tracking-tighter text-white uppercase leading-none opacity-0 translate-y-20">
               Sartorial
             </h1>
          </div>
          <div className="overflow-hidden mb-8">
             <h1 className="hero-title text-5xl md:text-8xl lg:text-[9rem] font-serif font-black tracking-tighter text-white/90 uppercase leading-none italic opacity-0 translate-y-20">
               Elegance
             </h1>
          </div>
          <div className="overflow-hidden flex justify-center">
             <p className="hero-subtitle max-w-md text-sm font-sans tracking-[0.3em] uppercase text-white/80 opacity-0">
               The Autumn / Winter Collection '26
             </p>
          </div>
          
          <div className="mt-12 overflow-hidden flex justify-center gap-6 opacity-0 hero-buttons">
             <Link to="/shop" className="px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-slate-200 transition-colors">
               Explore Collection
             </Link>
             <button 
               onClick={() => setIsFilmOpen(true)}
               className="px-8 py-4 border border-white/30 text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all backdrop-blur-sm flex items-center gap-2 group cursor-pointer"
             >
               <Play size={13} className="fill-current group-hover:scale-110 transition-transform" />
               <span>Watch Film</span>
             </button>
          </div>
        </div>
      </section>

      {/* Intro Editorial Section */}
      <section className="py-20 md:py-28 px-4 sm:px-8 lg:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 fade-up">
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              A masterclass in modern <span className="italic font-light">tailoring</span>.
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 font-sans font-light leading-relaxed mb-12">
              We believe in the power of understated luxury. Every garment is meticulously crafted from the finest materials, designed to transcend seasonal trends and become a staple in your curated wardrobe.
            </p>
            <Link to="/shop" className="hover-target inline-block border-b border-black dark:border-white pb-2 text-sm font-bold uppercase tracking-widest transition-opacity hover:opacity-50">
              Discover The Atelier
            </Link>
          </div>
          <div className="lg:col-span-7 relative h-[400px] md:h-[450px] w-full overflow-hidden rounded-sm fade-up">
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80" 
              alt="Editorial look" 
              className="img-parallax absolute top-[-10%] left-0 w-full h-[120%] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
        </div>
      </section>

      {/* Horizontal Scroll Gallery */}
      <section ref={horizontalWrapper} className="h-screen w-full overflow-hidden bg-[#f4f4f5] dark:bg-[#121212]">
        <div ref={horizontalSection} className="flex h-full w-[400vw]">
          {[
            { img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=80", title: "Minimalist" },
            { img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=1200&q=80", title: "Structure" },
            { img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&q=80", title: "Fluidity" },
            { img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=1200&q=80", title: "Accessories" }
          ].map((item, i) => (
            <div key={i} className="horizontal-panel w-screen h-full flex items-center justify-center p-8 md:p-24 relative">
               <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none"></div>
               <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale" />
               <h2 className="absolute z-20 text-[10vw] font-serif font-black uppercase text-white mix-blend-difference pointer-events-none">
                 {item.title}
               </h2>
            </div>
          ))}
        </div>
      </section>

      <ServicesSection />


      {/* Editorial Luxury Showcase Section */}
      <section id="curated-selections" className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-12 max-w-[1500px] mx-auto overflow-hidden">
        {/* ROW 1: New Collection Tag + Vogue Card + Gucci Card + Italian Luxury Tag */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-7 items-center">
          {/* Left Tag: New Collection / Timeless Style & Arcs */}
          <div className="md:col-span-3 lg:col-span-2 flex flex-col justify-center pl-1 sm:pl-2 fade-up relative">
            <span className="text-[11px] font-sans font-bold tracking-[0.25em] uppercase text-neutral-900 dark:text-neutral-100">
              NEW<br />COLLECTION
            </span>
            <div className="w-9 h-[1.5px] bg-neutral-900 dark:bg-neutral-100 my-3.5"></div>
            <p className="font-serif italic text-base sm:text-lg text-neutral-800 dark:text-neutral-200 leading-snug">
              Timeless<br />Style,<br />Modern You.
            </p>

            {/* Concentric Arc Curves directly under the text */}
            <div className="w-32 h-28 mt-4 pointer-events-none opacity-40 dark:opacity-20 hidden md:block">
              <svg viewBox="0 0 120 100" fill="none" className="w-full h-full stroke-neutral-400 dark:stroke-neutral-500">
                <circle cx="0" cy="100" r="35" strokeWidth="1" />
                <circle cx="0" cy="100" r="60" strokeWidth="1" />
                <circle cx="0" cy="100" r="85" strokeWidth="1" />
              </svg>
            </div>
          </div>

          {/* Card 1: Vogue (Larger, prominent editorial format) */}
          <div className="col-span-12 sm:col-span-7 md:col-span-5 lg:col-span-5 fade-up">
            <Link to="/product/1" className="block group">
              <div className="border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#141312] rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] group-hover:shadow-xl transition-all duration-500 flex flex-col">
                <div className="overflow-hidden bg-[#efefef] dark:bg-[#1c1a18] h-[360px] sm:h-[400px] md:h-[440px] relative flex items-center justify-center p-2.5 sm:p-3">
                  <img 
                    src="/images/vogue-ad.jpg" 
                    className="img-parallax w-full h-full object-cover rounded-xl group-hover:scale-105 editorial-half-bw" 
                    alt="Vogue" 
                  />
                </div>
                <div className="p-3.5 sm:px-5 sm:py-3.5 flex justify-between items-center bg-white dark:bg-[#141312] border-t border-neutral-100 dark:border-neutral-800/80">
                  <h3 className="font-serif text-sm tracking-[0.2em] uppercase font-medium text-neutral-900 dark:text-neutral-100">
                    VOGUE
                  </h3>
                  <div className="flex items-center gap-2.5">
                    <span className="font-sans text-xs tracking-wider font-semibold text-neutral-800 dark:text-neutral-200">$890</span>
                    <svg className="w-4 h-4 text-neutral-800 dark:text-neutral-200 group-hover:translate-x-1.5 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 2: Gucci (Compact, offset editorial format - distinct size) */}
          <div className="col-span-12 sm:col-span-5 md:col-span-3 lg:col-span-3 fade-up md:self-end">
            <Link to="/product/2" className="block group">
              <div className="border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#141312] rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] group-hover:shadow-xl transition-all duration-500 flex flex-col">
                <div className="overflow-hidden bg-[#efefef] dark:bg-[#1e1c19] h-[260px] sm:h-[290px] md:h-[320px] relative flex items-center justify-center p-2.5 sm:p-3">
                  <img 
                    src="/images/gucci-ad.jpg" 
                    className="img-parallax w-full h-full object-cover rounded-xl group-hover:scale-105 editorial-half-bw" 
                    alt="Gucci" 
                  />
                </div>
                <div className="p-3.5 sm:px-5 sm:py-3.5 flex justify-between items-center bg-white dark:bg-[#141312] border-t border-neutral-100 dark:border-neutral-800/80">
                  <h3 className="font-serif text-sm tracking-[0.2em] uppercase font-medium text-neutral-900 dark:text-neutral-100">
                    GUCCI
                  </h3>
                  <div className="flex items-center gap-2.5">
                    <span className="font-sans text-xs tracking-wider font-semibold text-neutral-800 dark:text-neutral-200">$450</span>
                    <svg className="w-4 h-4 text-neutral-800 dark:text-neutral-200 group-hover:translate-x-1.5 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Right Tag: Gucci Monogram + Italian Luxury Redefined */}
          <div className="col-span-12 md:col-span-1 lg:col-span-2 flex flex-col items-center justify-center text-center pr-1 sm:pr-2 fade-up">
            {/* Interlocking Monogram Emblem */}
            <div className="w-11 h-11 mb-2 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-9 h-9 fill-current text-neutral-900 dark:text-neutral-100">
                <path d="M38 28c-12 0-22 10-22 22s10 22 22 22c8 0 15-4 19-11h-9c-2 4-6 6-10 6-9 0-16-7-16-17s7-17 16-17c4 0 8 2 10 6h9c-4-7-11-11-19-11zm24 0c-8 0-15 4-19 11h9c2-4 6-6 10-6 9 0 16 7 16 17s-7 17-16 17c-4 0-8-2-10-6h-9c4 7 11 11 19 11 12 0 22-10 22-22s-10-22-22-22z"/>
              </svg>
            </div>
            <div className="w-[1px] h-10 bg-neutral-300 dark:bg-neutral-700 my-3"></div>
            <span className="text-[10px] tracking-[0.25em] font-bold uppercase text-neutral-800 dark:text-neutral-200 leading-relaxed">
              ITALIAN<br />LUXURY<br />REDEFINED
            </span>
          </div>
        </div>

        {/* ROW 2: Minimal Runway Card + Zara Woman Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 mt-7 md:mt-8 items-stretch relative">
          {/* Card 3: 01 Minimal Runway Card */}
          <div className="col-span-12 lg:col-span-7 fade-up">
            <Link to="/product/3" className="block group h-full">
              <div className="border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#141312] rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] group-hover:shadow-xl transition-all duration-500 flex flex-col sm:flex-row h-full">
                {/* Left Inner Sidebar: 01 | Minimal Is The New Luxe */}
                <div className="w-full sm:w-28 md:w-32 p-5 flex flex-col justify-between items-center text-center border-b sm:border-b-0 sm:border-r border-neutral-100 dark:border-neutral-800/80 bg-white dark:bg-[#141312]">
                  <span className="font-serif text-lg md:text-xl font-light text-neutral-800 dark:text-neutral-200">01</span>
                  <div className="w-[1px] h-9 md:h-11 bg-neutral-300 dark:bg-neutral-700 my-3.5"></div>
                  <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    Minimal<br />Is The<br />New Luxe
                  </span>
                </div>

                {/* Center Image */}
                <div className="flex-1 relative overflow-hidden bg-[#efefef] dark:bg-[#1c1a18] min-h-[235px] sm:min-h-[270px]">
                  <img 
                    src="/images/farfetch-ad.jpg" 
                    className="img-parallax w-full h-full object-cover group-hover:scale-105 editorial-half-bw" 
                    alt="Minimal Luxury" 
                  />
                </div>

                {/* Right Inner Sidebar: NEW ARRIVALS */}
                <div className="w-full sm:w-24 md:w-28 p-4 sm:p-5 flex flex-col justify-center items-center text-center border-t sm:border-t-0 sm:border-l border-neutral-100 dark:border-neutral-800/80 bg-white dark:bg-[#141312]">
                  <span className="text-[9px] tracking-[0.25em] font-bold uppercase text-neutral-800 dark:text-neutral-200 leading-snug">
                    NEW<br />ARRIVALS
                  </span>
                  <div className="w-6 h-[1.5px] bg-neutral-800 dark:bg-neutral-200 mt-2.5"></div>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 4: Zara Woman Collection Card */}
          <div className="col-span-12 lg:col-span-5 fade-up">
            <Link to="/product/4" className="block group h-full">
              <div className="border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#141312] rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] group-hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-full">
                <div className="flex flex-col sm:flex-row flex-1">
                  {/* Zara Image */}
                  <div className="flex-1 relative overflow-hidden bg-[#efefef] dark:bg-[#1c1a18] min-h-[215px] sm:min-h-[245px]">
                    <img 
                      src="/images/zara-clean.jpg" 
                      className="img-parallax w-full h-full object-cover group-hover:scale-105 editorial-half-bw" 
                      alt="Zara" 
                    />
                  </div>

                  {/* Right Inner Sidebar */}
                  <div className="w-full sm:w-32 md:w-36 p-5 flex flex-col justify-center items-center text-center border-t sm:border-t-0 sm:border-l border-neutral-100 dark:border-neutral-800/80 bg-white dark:bg-[#141312]">
                    {/* Star Icon */}
                    <svg className="w-5 h-5 mb-3 text-neutral-400 dark:text-neutral-500" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
                    </svg>
                    <span className="text-[9px] tracking-[0.2em] font-bold uppercase text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      ZARA<br />WOMAN<br />COLLECTION
                    </span>
                    <div className="w-8 h-[1.5px] bg-neutral-800 dark:bg-neutral-200 mt-2.5"></div>
                  </div>
                </div>

                {/* Footer Bar */}
                <div className="p-3 sm:px-5 sm:py-3 flex justify-between items-center bg-white dark:bg-[#141312] border-t border-neutral-100 dark:border-neutral-800/80">
                  <h3 className="font-serif text-sm tracking-[0.2em] uppercase font-medium text-neutral-900 dark:text-neutral-100">
                    ZARA
                  </h3>
                  <div className="flex items-center gap-2.5">
                    <span className="font-sans text-xs tracking-wider font-semibold text-neutral-800 dark:text-neutral-200">$320</span>
                    <svg className="w-4 h-4 text-neutral-800 dark:text-neutral-200 group-hover:translate-x-1.5 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Decorative background arc curves - Right Edge */}
          <div className="absolute right-[-30px] bottom-[-10px] w-40 h-40 pointer-events-none opacity-35 dark:opacity-20 hidden md:block">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full stroke-neutral-400 dark:stroke-neutral-500">
              <circle cx="100" cy="100" r="30" strokeWidth="1" />
              <circle cx="100" cy="100" r="55" strokeWidth="1" />
              <circle cx="100" cy="100" r="80" strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* BOTTOM TAGLINE: CURATED. TIMELESS. YOU. */}
        <div className="mt-14 sm:mt-18 flex items-center justify-center gap-4 sm:gap-6 fade-up">
          <div className="h-[1px] w-12 sm:w-20 bg-neutral-300 dark:bg-neutral-700"></div>
          <span className="text-[10px] sm:text-xs font-serif tracking-[0.3em] uppercase text-neutral-700 dark:text-neutral-300 font-medium">
            CURATED. TIMELESS. YOU.
          </span>
          <div className="h-[1px] w-12 sm:w-20 bg-neutral-300 dark:bg-neutral-700"></div>
        </div>
      </section>

      <Features />
      <WardrobeOutfits />
      <BrandCarousel />

      {/* Cinematic Fashion Film Modal */}
      {isFilmOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 sm:p-6"
          onClick={() => setIsFilmOpen(false)}
        >
          {/* Modal Container */}
          <div 
            className="relative w-full max-w-[420px] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header: Title Badge & Close Button */}
            <div className="w-full flex items-center justify-between pb-3 px-1 text-white select-none">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[10px] tracking-[0.25em] uppercase font-sans font-bold text-white/90">
                  THE ECO ERA • CAMPAIGN FILM '26
                </span>
              </div>
              <button 
                onClick={() => setIsFilmOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close film"
              >
                <X size={16} />
              </button>
            </div>

            {/* Video Player Card */}
            <div className="relative w-full aspect-[9/16] max-h-[76vh] rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/20">
              <video 
                src="/video%20home/eco_era_fashion.mp4" 
                autoPlay 
                loop 
                playsInline 
                controls
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom Caption & Shop CTA */}
            <div className="w-full flex items-center justify-between pt-3.5 px-1">
              <p className="text-[11px] font-sans text-neutral-300 max-w-[240px] leading-tight">
                Dressed to express, not impress. Timeless style that reflects your values.
              </p>
              <Link 
                to="/shop" 
                onClick={() => setIsFilmOpen(false)}
                className="bg-white text-black hover:bg-neutral-200 text-[10px] font-bold tracking-widest uppercase px-4 py-2 rounded-full shadow-lg transition-colors"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
