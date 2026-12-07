import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  Truck,
  Globe,
  Package,
  ShieldCheck
} from 'lucide-react';
import { toast } from 'sonner';

// 10 Brand Cards with Ultra HD 1024px photography and custom vector logos
const brandCards = [
  { 
    name: 'ZARA', 
    slug: 'zara', 
    image: '/images/brands/hd/card-zara.jpg',
    logo: (
      <span className="font-serif tracking-[-0.06em] text-2xl sm:text-3xl md:text-4xl font-black text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] select-none">
        ZARA
      </span>
    )
  },
  { 
    name: 'GUCCI', 
    slug: 'gucci', 
    image: '/images/brands/hd/card-gucci.jpg',
    logo: (
      <div className="text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] select-none">
        <span className="font-serif tracking-[0.28em] text-lg sm:text-xl md:text-2xl font-bold text-white block pl-1">
          GUCCI
        </span>
        <span className="font-serif text-xs sm:text-sm tracking-[0.35em] text-white/95 font-semibold mt-0.5 block">
          GG
        </span>
      </div>
    )
  },
  { 
    name: 'H&M', 
    slug: 'hm', 
    image: '/images/brands/hd/card-hm.jpg',
    logo: (
      <span className="font-serif italic font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tighter drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] select-none">
        H&M
      </span>
    )
  },
  { 
    name: 'MANGO', 
    slug: 'mango', 
    image: '/images/brands/hd/card-mango.jpg',
    logo: (
      <span className="font-sans font-bold tracking-[0.25em] text-base sm:text-lg md:text-xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] select-none pl-1">
        MANGO
      </span>
    )
  },
  { 
    name: 'PRADA', 
    slug: 'prada', 
    image: '/images/brands/hd/card-prada.jpg',
    logo: (
      <span className="font-serif font-black tracking-[0.25em] text-lg sm:text-xl md:text-2xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] select-none pl-1">
        PRADA
      </span>
    )
  },
  { 
    name: 'Calvin Klein', 
    slug: 'calvin-klein', 
    image: '/images/brands/hd/card-calvin-klein.jpg',
    logo: (
      <span className="font-sans font-normal tracking-wide text-base sm:text-lg md:text-xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] select-none">
        Calvin Klein
      </span>
    )
  },
  { 
    name: 'NIKE', 
    slug: 'nike', 
    image: '/images/brands/hd/card-nike.jpg',
    logo: (
      <div className="text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] select-none flex flex-col items-center">
        <span className="font-sans font-black italic tracking-tighter text-2xl sm:text-3xl md:text-4xl text-white block leading-none">
          NIKE
        </span>
        <svg className="w-12 h-3.5 mt-0.5 fill-white" viewBox="0 0 24 8">
          <path d="M0 7.2C5.5 6.2 13 2.5 24 0C16.5 4.2 7.5 6.8 0 7.2Z"/>
        </svg>
      </div>
    )
  },
  { 
    name: 'adidas', 
    slug: 'adidas', 
    image: '/images/brands/hd/card-adidas.jpg',
    logo: (
      <div className="text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] select-none flex flex-col items-center">
        <div className="flex justify-center items-end gap-1 mb-1">
          <div className="w-1.5 h-3 bg-white -rotate-30 origin-bottom rounded-[1px]"></div>
          <div className="w-1.5 h-4.5 bg-white -rotate-30 origin-bottom rounded-[1px]"></div>
          <div className="w-1.5 h-6 bg-white -rotate-30 origin-bottom rounded-[1px]"></div>
        </div>
        <span className="font-sans font-bold text-sm sm:text-base md:text-lg text-white lowercase tracking-wider block">
          adidas
        </span>
      </div>
    )
  },
  { 
    name: "Levi's", 
    slug: 'levis', 
    image: '/images/brands/hd/card-levis.jpg',
    logo: (
      <div className="bg-white text-black px-3 py-1 font-sans font-black tracking-tight text-xs sm:text-sm md:text-base shadow-lg select-none rounded-[1px]">
        <span className="text-[#c41230]">Levi's®</span>
      </div>
    )
  },
  { 
    name: 'new balance', 
    slug: 'new-balance', 
    image: '/images/brands/hd/card-new-balance.jpg',
    logo: (
      <div className="text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] select-none">
        <span className="font-sans font-black italic text-xl sm:text-2xl text-white block leading-tight">
          NB
        </span>
        <span className="font-sans text-[10px] sm:text-xs font-semibold tracking-wider text-white uppercase block">
          new balance
        </span>
      </div>
    )
  },
];

// Brands in the interactive logo strip - 100% Vector Crisp (Zero Blur)
const stripBrands = [
  { 
    name: 'ZARA', 
    slug: 'zara',
    logo: (
      <span className="font-serif tracking-[-0.08em] text-xl sm:text-2xl md:text-[26px] font-black text-neutral-900 select-none transition-transform duration-300 group-hover:scale-105">
        ZARA
      </span>
    )
  },
  { 
    name: 'GUCCI', 
    slug: 'gucci',
    logo: (
      <span className="font-serif tracking-[0.34em] text-sm sm:text-base md:text-[17px] font-bold text-neutral-900 select-none pl-1 transition-transform duration-300 group-hover:scale-105">
        GUCCI
      </span>
    )
  },
  { 
    name: 'H&M', 
    slug: 'hm',
    logo: (
      <span className="font-serif italic font-black text-xl sm:text-2xl md:text-[26px] text-neutral-900 tracking-tighter select-none transition-transform duration-300 group-hover:scale-105">
        H&M
      </span>
    )
  },
  { 
    name: 'MANGO', 
    slug: 'mango',
    logo: (
      <span className="font-sans font-bold tracking-[0.25em] text-xs sm:text-sm md:text-[15px] text-neutral-900 select-none pl-1 transition-transform duration-300 group-hover:scale-105">
        MANGO
      </span>
    )
  },
  { 
    name: 'PRADA', 
    slug: 'prada',
    logo: (
      <span className="font-serif font-black tracking-[0.26em] text-sm sm:text-base md:text-[17px] text-neutral-900 select-none pl-1 transition-transform duration-300 group-hover:scale-105">
        PRADA
      </span>
    )
  },
  { 
    name: 'Calvin Klein', 
    slug: 'calvin-klein',
    logo: (
      <span className="font-sans font-normal tracking-wide text-sm sm:text-base md:text-[16px] text-neutral-900 select-none transition-transform duration-300 group-hover:scale-105">
        Calvin Klein
      </span>
    )
  },
  { 
    name: 'NIKE', 
    slug: 'nike',
    logo: (
      <div className="flex items-center gap-1.5 select-none transition-transform duration-300 group-hover:scale-105">
        <span className="font-sans font-black italic tracking-tighter text-base sm:text-lg md:text-xl text-neutral-900 leading-none">
          NIKE
        </span>
        <svg className="w-6 sm:w-7 h-auto fill-neutral-900" viewBox="0 0 24 10">
          <path d="M0 9.2C5.5 8.2 13 4 24 0C16 4.8 7 7.5 0 9.2Z" />
        </svg>
      </div>
    )
  },
  { 
    name: 'adidas', 
    slug: 'adidas',
    logo: (
      <div className="flex flex-col items-center select-none transition-transform duration-300 group-hover:scale-105">
        <div className="flex items-end gap-[2px] mb-0.5">
          <div className="w-[3px] h-[7px] bg-neutral-900 -rotate-30 origin-bottom rounded-[0.5px]"></div>
          <div className="w-[3px] h-[10px] bg-neutral-900 -rotate-30 origin-bottom rounded-[0.5px]"></div>
          <div className="w-[3px] h-[14px] bg-neutral-900 -rotate-30 origin-bottom rounded-[0.5px]"></div>
        </div>
        <span className="font-sans font-bold text-[11px] sm:text-xs text-neutral-900 lowercase tracking-wider leading-none">
          adidas
        </span>
      </div>
    )
  },
];



export function Brands() {
  const [email, setEmail] = useState('');
  const logoStripRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleScrollLeft = () => {
    if (logoStripRef.current) {
      logoStripRef.current.scrollBy({ left: -240, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (logoStripRef.current) {
      logoStripRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Thank you for subscribing to our brand drops!');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-black selection:text-white">
      {/* 1. HERO SECTION WITH BACKGROUND IMAGE & OVERLAID CONTENT */}
      <section className="relative w-full border-b border-neutral-200/80 overflow-hidden min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] flex items-center bg-white">
        {/* Full-width Background Image */}
        <img 
          src="/images/brands/hero-bg-wide.jpg" 
          alt="Icons You Love Background" 
          className="absolute inset-0 w-full h-full object-cover object-right md:object-center select-none pointer-events-none"
        />

        {/* Subtle white gradient on left for optimum text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent md:via-white/40 pointer-events-none"></div>

        {/* Content Container on Top of Background */}
        <div className="relative max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-20 z-10">
          <div className="max-w-xl">
            <span className="block text-[11px] font-semibold tracking-[0.25em] text-neutral-600 uppercase mb-4">
              OUR BRANDS
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-normal text-neutral-950 tracking-tight leading-[1.05] mb-5">
              Icons <br /> You Love
            </h1>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-md font-sans mb-8">
              A curated selection of the world's most desired fashion brands — all in one place.
            </p>
            <Link 
              to="/shop"
              className="inline-flex items-center gap-2.5 bg-neutral-950 text-white text-xs font-semibold tracking-widest uppercase px-7 py-3.5 hover:bg-neutral-800 transition-colors shadow-sm"
            >
              <span>EXPLORE BRANDS</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Elegant Right-side Tagline - Direct on Background (No Box Card) */}
        <div className="absolute right-6 sm:right-12 lg:right-20 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center select-none z-10">
          <div className="w-[1px] h-9 bg-neutral-600 mb-3"></div>
          <div className="text-[11px] tracking-[0.28em] text-neutral-800 font-medium uppercase text-center leading-[2] pl-1">
            <div>FASHION</div>
            <div>BEYOND</div>
            <div>TRENDS</div>
          </div>
          <div className="w-6 h-[1px] bg-neutral-600 mt-3"></div>
        </div>
      </section>

      {/* 2. LOGO MARQUEE / STRIP */}
      <section className="w-full border-b border-neutral-200/80 bg-white py-5 sm:py-7">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-3 sm:gap-6">
          <button 
            onClick={handleScrollLeft}
            aria-label="Scroll brands left"
            className="p-2 text-neutral-400 hover:text-black hover:bg-neutral-100 rounded-full transition-colors flex-shrink-0 cursor-pointer"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>

          <div 
            ref={logoStripRef}
            className="flex-1 flex items-center justify-between gap-8 sm:gap-12 md:gap-16 overflow-x-auto no-scrollbar scroll-smooth px-4 py-1"
          >
            {stripBrands.map((brand, idx) => (
              <Link 
                key={idx} 
                to={`/shop?search=${encodeURIComponent(brand.name)}`}
                className="group flex-shrink-0 opacity-75 hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
              >
                {brand.logo}
              </Link>
            ))}
          </div>

          <button 
            onClick={handleScrollRight}
            aria-label="Scroll brands right"
            className="p-2 text-neutral-400 hover:text-black hover:bg-neutral-100 rounded-full transition-colors flex-shrink-0 cursor-pointer"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      </section>

      {/* 3. EXPLORE BY BRAND / ALL BRANDS GRID */}
      <section className="w-full bg-white pt-10 sm:pt-14 pb-4 sm:pb-6">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-6 sm:mb-8">
            <div>
              <span className="block text-[11px] font-semibold tracking-[0.2em] text-neutral-500 uppercase mb-2">
                EXPLORE BY BRAND
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-neutral-900 tracking-tight">
                All Brands
              </h2>
            </div>
            <Link 
              to="/shop" 
              className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-neutral-900 hover:text-neutral-600 transition-colors pb-1"
            >
              <span>VIEW ALL</span>
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* 10 Ultra-HD Brand Cards in 5-col Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            {brandCards.map((brand, index) => (
              <Link 
                key={index} 
                to={`/shop?search=${encodeURIComponent(brand.name)}`}
                className="group relative block overflow-hidden bg-white aspect-[1/1] cursor-pointer shadow-sm border border-neutral-100"
              >
                {/* Ultra Sharp 1024px Image */}
                <img 
                  src={brand.image} 
                  alt={brand.name} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="eager"
                />
                
                {/* Elegant Vignette Overlay for Crisp Logo Contrast */}
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors duration-500"></div>

                {/* Perfectly Centered Vector Brand Logo */}
                <div className="absolute inset-0 flex items-center justify-center p-3 pointer-events-none transition-transform duration-500 group-hover:scale-105">
                  {brand.logo}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED BRAND / GUCCI SHOWCASE (FULL BLEED TO RIGHT EDGE) */}
      <section className="w-full bg-white pt-4 sm:pt-6 pb-12 sm:pb-16 overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 w-full">
          {/* Left Column: Info & CTA aligned with standard page left margin */}
          <div 
            className="w-full lg:w-[36%] xl:w-[32%] pl-4 sm:pl-8 lg:pl-12 pr-4 sm:pr-8 lg:pr-4 flex flex-col justify-center flex-shrink-0"
            style={{ paddingLeft: 'max(1rem, calc((100vw - 1400px) / 2 + 2rem))' }}
          >
            <span className="block text-[11px] font-semibold tracking-[0.2em] text-neutral-500 uppercase mb-2">
              FEATURED BRAND
            </span>
            <h3 className="text-4xl sm:text-5xl font-serif font-normal text-neutral-900 tracking-tight mb-4 leading-tight">
              Gucci
            </h3>
            <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-sm font-sans">
              Italian craftsmanship. Global influence. Gucci redefines luxury with bold creativity and timeless style. Discover the latest collection.
            </p>
            <div>
              <Link 
                to="/shop?search=Gucci"
                className="inline-flex items-center gap-2 bg-neutral-950 text-white text-[11px] font-semibold tracking-widest uppercase px-6 py-3 hover:bg-neutral-800 transition-colors shadow-sm"
              >
                <span>SHOP GUCCI</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right Section: 3-Panel Visuals extending flush to the right edge with elegant editorial height */}
          <div className="w-full lg:flex-1 grid grid-cols-3 gap-1.5 sm:gap-2.5 h-[280px] sm:h-[340px] md:h-[380px] lg:h-[410px] mr-0 pr-0">
            {/* Panel 1: First Photo (gucci-model-new.jpg) */}
            <div className="overflow-hidden bg-neutral-100 h-full">
              <img 
                src="/images/brands/hd/gucci-model-new.jpg" 
                alt="Gucci Fashion Editorial" 
                className="w-full h-full object-cover object-top sm:object-center transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Panel 2: Second Photo (gucci2.jpg) */}
            <div className="overflow-hidden bg-neutral-100 h-full">
              <img 
                src="/images/brands/hd/gucci2.jpg" 
                alt="Gucci Luxury Collection" 
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Panel 3: Gucci Bold Minimalist Typography Panel */}
            <div className="bg-white border border-neutral-200/80 h-full flex flex-col items-center justify-center text-center p-3 sm:p-5 select-none shadow-sm">
              <span className="font-serif tracking-[0.42em] text-xs sm:text-sm md:text-base font-normal text-neutral-900 uppercase pl-1.5">
                GUCCI
              </span>
              <div className="w-8 sm:w-10 h-[1px] bg-neutral-300 my-3 sm:my-4"></div>
              <div className="space-y-1 sm:space-y-1.5 text-[9px] sm:text-[10px] tracking-[0.25em] text-neutral-700 uppercase font-medium">
                <div>BOLD</div>
                <div>CREATIVE</div>
                <div>TIMELESS</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRUST VALUE PROPOSITIONS STRIP (MATCHING USER SCREENSHOT) */}
      <section className="w-full bg-white border-t border-neutral-100 py-10 sm:py-14">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {/* 1. Authentic Products */}
          <div className="group flex flex-col items-center text-center px-4 sm:px-6 cursor-pointer transition-all duration-300">
            <div className="mb-2.5 text-neutral-900 group-hover:text-red-600 group-hover:scale-110 transition-all duration-300">
              <Truck size={28} strokeWidth={1.3} />
            </div>
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-red-600 mb-1 font-sans transition-colors duration-300">
              Authentic Products
            </h4>
            <p className="text-[11px] sm:text-xs text-neutral-500 group-hover:text-red-500/90 font-sans transition-colors duration-300">
              100% genuine guarantee
            </p>
          </div>

          {/* 2. Global Selection */}
          <div className="group flex flex-col items-center text-center px-4 sm:px-6 md:border-l border-neutral-200 cursor-pointer transition-all duration-300">
            <div className="mb-2.5 text-neutral-900 group-hover:text-red-600 group-hover:scale-110 transition-all duration-300">
              <Globe size={28} strokeWidth={1.3} />
            </div>
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-red-600 mb-1 font-sans transition-colors duration-300">
              Global Selection
            </h4>
            <p className="text-[11px] sm:text-xs text-neutral-500 group-hover:text-red-500/90 font-sans transition-colors duration-300">
              Top international brands
            </p>
          </div>

          {/* 3. Curated Collections */}
          <div className="group flex flex-col items-center text-center px-4 sm:px-6 md:border-l border-neutral-200 cursor-pointer transition-all duration-300">
            <div className="mb-2.5 text-neutral-900 group-hover:text-red-600 group-hover:scale-110 transition-all duration-300">
              <Package size={28} strokeWidth={1.3} />
            </div>
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-red-600 mb-1 font-sans transition-colors duration-300">
              Curated Collections
            </h4>
            <p className="text-[11px] sm:text-xs text-neutral-500 group-hover:text-red-500/90 font-sans transition-colors duration-300">
              Only the best for you
            </p>
          </div>

          {/* 4. Trusted Shopping */}
          <div className="group flex flex-col items-center text-center px-4 sm:px-6 md:border-l border-neutral-200 cursor-pointer transition-all duration-300">
            <div className="mb-2.5 text-neutral-900 group-hover:text-red-600 group-hover:scale-110 transition-all duration-300">
              <ShieldCheck size={28} strokeWidth={1.3} />
            </div>
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-red-600 mb-1 font-sans transition-colors duration-300">
              Trusted Shopping
            </h4>
            <p className="text-[11px] sm:text-xs text-neutral-500 group-hover:text-red-500/90 font-sans transition-colors duration-300">
              Secure & seamless
            </p>
          </div>
        </div>
      </div>
    </section>



      {/* 6. STAY IN THE LOOP NEWSLETTER BANNER (WITH CAMPAIGN VIDEO) */}
      <section className="w-full relative overflow-hidden bg-[#faf9f6] border-t border-neutral-200/80">
        <div className="relative max-w-[1440px] mx-auto min-h-[280px] sm:min-h-[320px] md:min-h-[350px] lg:min-h-[380px] flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 px-4 sm:px-8 lg:px-12 py-6 md:py-8">
          {/* Left Side: Campaign Video Card (Sleek Compact Height) */}
          <div className="w-full sm:w-[230px] md:w-[250px] lg:w-[260px] h-[280px] sm:h-[310px] md:h-[340px] lg:h-[360px] rounded-xl overflow-hidden shadow-md relative flex-shrink-0 bg-black border border-neutral-200/80">
            <video 
              src="/video%20home/eco_era_fashion.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover select-none"
            />
          </div>

          {/* Center Form Content */}
          <div className="w-full lg:flex-1 flex flex-col items-center text-center px-2 sm:px-6 z-10">
            <span className="block text-[11px] font-semibold tracking-[0.25em] text-neutral-600 uppercase mb-2 sm:mb-2.5">
              STAY IN THE LOOP
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-serif font-normal text-neutral-900 tracking-tight mb-2 sm:mb-2.5 leading-tight">
              New Brands. Exclusive Drops.
            </h3>
            <p className="text-neutral-600 text-xs sm:text-sm mb-6 sm:mb-7 max-w-md font-sans">
              Be the first to know about new arrivals, brand launches and special offers.
            </p>

            <form onSubmit={handleSubscribe} className="w-full max-w-md flex flex-col sm:flex-row gap-0 shadow-sm">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address" 
                className="flex-1 bg-white border border-neutral-300 sm:border-r-0 px-4 py-3 sm:py-3.5 text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                required
              />
              <button 
                type="submit"
                className="bg-neutral-950 text-white text-[11px] font-semibold tracking-widest uppercase px-6 py-3.5 hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
              >
                <span>SUBSCRIBE</span>
                <ArrowRight size={13} />
              </button>
            </form>
          </div>

          {/* Right Slogan (Vertical Divider + Text + Dash) */}
          <div className="hidden md:flex items-center pl-6 lg:pl-10 xl:pl-14 flex-shrink-0 z-10">
            <div className="border-l border-neutral-400/80 pl-6 py-2 text-left select-none">
              <div className="space-y-1 text-[10px] tracking-[0.25em] text-neutral-700 uppercase font-medium leading-relaxed">
                <div>A</div>
                <div>MORE</div>
                <div>CONSCIOUS</div>
                <div>TOMORROW</div>
              </div>
              <div className="w-8 h-[1px] bg-neutral-400 mt-3"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

