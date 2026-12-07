import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    img: '/images/services/models%20pic/model1.jpg',
    alt: 'Fashion Model Pose'
  },
  {
    id: 2,
    img: '/images/services/models%20pic/model2.jpg',
    alt: 'Capsule Fashion Collection'
  },
  {
    id: 3,
    img: '/images/services/models%20pic/model3.jpg',
    alt: 'Editorial Fashion Style'
  },
  {
    id: 4,
    img: '/images/services/models%20pic/model4.jpg',
    alt: 'Luxury Apparel Showcase'
  },
  {
    id: 5,
    img: '/images/services/models%20pic/model5.jpg',
    alt: 'Contemporary Fashion Look'
  },
  {
    id: 6,
    img: '/images/services/models%20pic/model6.jpg',
    alt: 'Minimalist Fashion Portrait'
  }
];

const paletteOptions = [
  {
    id: 'rose',
    name: 'Rose Magenta',
    color: '#E63946',
    video: '/video%20home/Change_video_dress_color_theme_20261006161828.mp4'
  },
  {
    id: 'beige',
    name: 'Sand Beige',
    color: '#D4C3B3',
    video: '/video%20home/Nude_color_dress_needed_20261006161829.mp4'
  },
  {
    id: 'black',
    name: 'Onyx Black',
    color: '#111111',
    video: '/video%20home/Model_changing_outfit_colors_20261006161829.mp4'
  },
  {
    id: 'white',
    name: 'Ivory White',
    color: '#F4F4F0',
    video: '/video%20home/Fashion_outfit_transformation_video_20261006161828.mp4'
  }
];

export function ServicesSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState('next');
  const [selectedPalette, setSelectedPalette] = useState(paletteOptions[0]);

  const nextSlide = () => {
    setDirection('next');
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection('prev');
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="w-full bg-white dark:bg-[#0c0c0c] overflow-hidden border-t border-b border-neutral-200/80 dark:border-neutral-800">
      <div className="flex flex-col lg:flex-row w-full items-stretch min-h-[320px] md:min-h-[360px] lg:min-h-[390px] max-h-[420px]">
        
        {/* LEFT HALF: High-Definition Outfit Transformation Video + Modern Overlay Tags */}
        <div className="w-full lg:w-[49%] relative min-h-[260px] sm:min-h-[320px] lg:min-h-[390px] overflow-hidden group bg-neutral-900">
          <video 
            key={selectedPalette.id}
            src={selectedPalette.video} 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover object-center select-none contrast-[1.04] brightness-[1.02] transition-transform duration-1000 group-hover:scale-[1.03]"
          />

          {/* Subtle Luxury Gradient Vignette for Depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none"></div>

          {/* Top-Left Vertical Tag: CLOTHES FOR A BETTER TOMORROW */}
          <div className="absolute top-6 left-6 sm:top-8 sm:left-8 flex items-start gap-2.5 z-10 pointer-events-none">
            <div className="w-[2px] h-8 bg-white/90 shadow-sm mt-0.5"></div>
            <span className="text-[8.5px] sm:text-[9px] font-sans font-bold tracking-[0.24em] text-white uppercase leading-[1.35] drop-shadow-md">
              CLOTHES<br />FOR A<br />BETTER<br />TOMORROW
            </span>
          </div>

          {/* Bottom-Left Modern Glass Badge */}
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-10 flex items-center gap-3 pointer-events-none">
            <div className="bg-black/50 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[9px] font-sans font-bold tracking-[0.2em] text-white uppercase">AUTUMN / WINTER '26 • {selectedPalette.name}</span>
            </div>
          </div>

          {/* Right-Side Editorial Design Overlays */}
          
          {/* 1. Arc Geometric Curves Graphic on Top-Right */}
          <div className="absolute top-0 right-0 w-36 h-36 pointer-events-none opacity-30 z-10 hidden sm:block">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full stroke-white">
              <circle cx="100" cy="0" r="30" strokeWidth="0.8" />
              <circle cx="100" cy="0" r="55" strokeWidth="0.8" />
              <circle cx="100" cy="0" r="80" strokeWidth="0.8" />
            </svg>
          </div>

          {/* 2. Right-Side Interactive Dress Color Palette Swatches */}
          <div className="absolute top-1/2 right-6 -translate-y-1/2 z-20 hidden sm:flex flex-col items-center gap-2.5 bg-black/40 backdrop-blur-md p-2.5 rounded-full border border-white/20 shadow-xl">
            <span className="text-[7.5px] font-bold tracking-[0.2em] uppercase text-white/80 [writing-mode:vertical-lr] rotate-180 mb-1">PALETTE</span>
            {paletteOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedPalette(opt)}
                className={`w-4 h-4 rounded-full border border-white/50 transition-all duration-300 shadow-md cursor-pointer hover:scale-125 ${
                  selectedPalette.id === opt.id 
                    ? 'ring-2 ring-white scale-125 shadow-lg opacity-100' 
                    : 'opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: opt.color }}
                title={opt.name}
                aria-label={`Select ${opt.name} palette`}
              />
            ))}
          </div>

          {/* 3. Glowing Four-Point Luxury Star Emblem on Bottom-Right */}
          <div className="absolute bottom-6 right-6 z-10 hidden sm:flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full shadow-lg">
            <svg className="w-3.5 h-3.5 text-amber-300 animate-pulse" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
            </svg>
            <span className="text-[8.5px] font-serif tracking-[0.2em] uppercase text-white font-medium">LUXE LOOK</span>
          </div>
        </div>

        {/* RIGHT HALF: Crisp White Studio Canvas with Header, Framed Slide Carousel & Right Column Controls */}
        <div className="w-full lg:w-[51%] bg-white dark:bg-[#0c0c0c] flex flex-col justify-center items-center relative px-6 sm:px-10 md:px-14 lg:px-12 xl:px-16 py-5 sm:py-6">
          
          {/* Top-Right Tag: STYLE LIVES HERE */}
          <div className="absolute top-5 right-6 sm:top-7 sm:right-8 hidden sm:flex items-start gap-2 text-right">
            <div className="w-[1.2px] h-8 bg-neutral-800 dark:bg-neutral-200 mt-0.5"></div>
            <span className="text-[8.5px] sm:text-[9px] font-sans font-semibold tracking-[0.24em] text-neutral-800 dark:text-neutral-200 uppercase leading-[1.35]">
              STYLE<br />LIVES<br />HERE
            </span>
          </div>

          {/* Main Title: OUR SERVICES */}
          <div className="text-center mb-3 sm:mb-3.5 select-none mt-1 sm:mt-0">
            <span className="block font-serif text-[11px] sm:text-xs tracking-[0.35em] text-neutral-800 dark:text-neutral-200 uppercase font-light mb-0.5">
              OUR
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-normal tracking-[0.22em] text-neutral-950 dark:text-white uppercase leading-none">
              SERVICES
            </h2>
          </div>

          {/* Interactive Slide Container with Sharp Crisp High-Res Image Display */}
          <div className="w-full max-w-[420px] relative">
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-[4px] bg-neutral-100 dark:bg-neutral-900 border-[5px] sm:border-[6px] border-white dark:border-neutral-700 shadow-[0_8px_25px_rgba(0,0,0,0.1)]">
              {slides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-all duration-500 ease-out transform ${
                    idx === currentSlide 
                      ? 'opacity-100 scale-100 translate-x-0 z-10' 
                      : direction === 'next'
                        ? 'opacity-0 scale-95 translate-x-6 pointer-events-none z-0'
                        : 'opacity-0 scale-95 -translate-x-6 pointer-events-none z-0'
                  }`}
                >
                  <img 
                    src={slide.img} 
                    alt={slide.alt} 
                    className="w-full h-full object-cover object-center select-none antialiased"
                  />
                </div>
              ))}
            </div>

            {/* Slide Dots Indicator */}
            <div className="flex justify-center items-center gap-1.5 mt-2.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentSlide ? 'next' : 'prev');
                    setCurrentSlide(idx);
                  }}
                  className={`h-1.5 transition-all duration-300 rounded-full ${
                    idx === currentSlide 
                      ? 'w-6 bg-neutral-900 dark:bg-white' 
                      : 'w-1.5 bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Action Button: LEARN MORE -> */}
          <div className="mt-3.5 sm:mt-4">
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center border border-neutral-900 dark:border-neutral-300 hover:bg-neutral-900 hover:text-white dark:hover:bg-neutral-100 dark:hover:text-black px-7 py-2 text-[10.5px] sm:text-[11px] font-sans font-medium tracking-[0.24em] text-neutral-900 dark:text-neutral-100 uppercase transition-all duration-300 shadow-sm"
            >
              <span>LEARN MORE</span>
              <span className="ml-2 text-xs font-light">→</span>
            </Link>
          </div>

          {/* Center-Right Vertical Line with Warm Sand Circular Interactive Next Arrow Button */}
          <div className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center">
            {/* Top vertical guide line */}
            <div className="w-[1px] h-14 bg-neutral-300 dark:bg-neutral-700"></div>
            
            {/* Circular Next Arrow Button with warm sand color like screenshot */}
            <button 
              onClick={nextSlide}
              className="my-2.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#D4C3B3] hover:bg-[#C2AF9E] dark:bg-[#383129] dark:hover:bg-[#4d443a] text-neutral-800 dark:text-neutral-200 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-115 active:scale-90 group cursor-pointer border border-white/60 dark:border-neutral-600"
              title="Next Slide"
              aria-label="Next slide"
            >
              <svg 
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Bottom vertical guide line */}
            <div className="w-[1px] h-14 bg-neutral-300 dark:bg-neutral-700"></div>
          </div>

          {/* Bottom-Right Tag: CURATED MODERN TIMELESS */}
          <div className="absolute bottom-5 right-6 sm:bottom-7 sm:right-8 hidden sm:flex flex-col items-end text-right">
            <span className="text-[8px] sm:text-[8.5px] font-sans font-semibold tracking-[0.24em] text-neutral-800 dark:text-neutral-200 uppercase leading-[1.35]">
              CURATED<br />MODERN<br />TIMELESS
            </span>
            <div className="w-6 h-[1.2px] bg-neutral-800 dark:bg-neutral-200 mt-1.5"></div>
          </div>

          {/* Mobile Quick Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 md:hidden w-7 h-7 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white/90 dark:bg-[#161616]/90 flex items-center justify-center text-neutral-700 dark:text-neutral-300 z-20 shadow-sm active:scale-95"
            aria-label="Previous slide"
          >
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button 
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 md:hidden w-7 h-7 rounded-full bg-[#D4C3B3] flex items-center justify-center text-neutral-800 z-20 shadow-sm active:scale-95"
            aria-label="Next slide"
          >
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M9 5l7 7-7 7" />
            </svg>
          </button>

        </div>

      </div>
    </section>
  );
}
