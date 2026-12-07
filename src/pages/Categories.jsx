import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { 
  Search, ArrowRight, ChevronDown, Check, Star, ShieldCheck, 
  Truck, CreditCard, RefreshCw, Headphones, Mail 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Categories() {
  const container = useRef();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Example state for filters (simplified for visuals)
  const [activeFilter, setActiveFilter] = useState('All');

  useGSAP(() => {
    // 1. Hero Reveal (Editorial)
    const tl = gsap.timeline();
    tl.from('.hero-left-item', { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out' })
      .from('.hero-glass-search', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8')
      .from('.hero-tag', { opacity: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' }, '-=0.4')
      // Parallax images reveal
      .fromTo('.editorial-img-1', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'power4.inOut' }, '-=1')
      .fromTo('.editorial-img-2', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.5, ease: 'power4.inOut' }, '-=1.2')
      .from('.hero-glass-card', { scale: 0.9, opacity: 0, y: 20, duration: 1, stagger: 0.2, ease: 'power3.out' }, '-=0.5');

    // Continuous floating animation for floating elements
    gsap.to('.hero-float', {
      y: -10,
      duration: 4,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: 0.5
    });

    // Mouse parallax effect for the right side
    const parallaxArea = document.querySelector('.parallax-area');
    if (parallaxArea) {
      parallaxArea.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        gsap.to('.editorial-img-1', { x: x * 1, y: y * 1, duration: 1, ease: 'power2.out' });
        gsap.to('.editorial-img-2', { x: x * -1.5, y: y * -1.5, duration: 1, ease: 'power2.out' });
        gsap.to('.hero-glass-card', { x: x * 2, y: y * 2, duration: 1, ease: 'power2.out' });
      });
    }

    // Scroll animations
    gsap.utils.toArray('.animate-section').forEach(section => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    });

    gsap.utils.toArray('.stagger-cards').forEach(container => {
      const cards = container.querySelectorAll('.stagger-card');
      gsap.from(cards, {
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      });
    });

    // Trending horizontal scroll effect
    gsap.to('.trending-scroll', {
      scrollTrigger: {
        trigger: '.trending-section',
        start: 'top center',
        end: 'bottom top',
        scrub: 1,
      },
      xPercent: -15,
      ease: 'none'
    });

  }, { scope: container });

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const featuredCategories = [
    { name: 'Women Fashion', count: '1,240', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80', span: 'col-span-1 md:col-span-2 row-span-2' },
    { name: 'Men Fashion', count: '890', img: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800&q=80', span: 'col-span-1' },
    { name: 'Accessories', count: '540', img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80', span: 'col-span-1' },
    { name: 'Shoes', count: '620', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80', span: 'col-span-1 md:col-span-2' }
  ];

  const gridCategories = [
    { name: 'Outerwear', desc: 'Coats & Jackets', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80' },
    { name: 'Knitwear', desc: 'Sweaters & Cardigans', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80' },
    { name: 'Bottoms', desc: 'Pants & Skirts', img: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=800&q=80' },
    { name: 'Dresses', desc: 'Evening & Casual', img: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80' },
    { name: 'Activewear', desc: 'Sport & Gym', img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&q=80' },
    { name: 'Lingerie', desc: 'Intimates & Sleep', img: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&q=80' },
    { name: 'Jewelry', desc: 'Fine & Fashion', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80' },
    { name: 'Bags', desc: 'Totes & Clutches', img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80' }
  ];

  return (
    <div ref={container} className="bg-[#FFFFFF] dark:bg-[#111111] min-h-screen text-[#111111] dark:text-white font-sans selection:bg-[#E63946] selection:text-white">
      {/* 1. Pop-Up Premium Hero Section */}
      <section className="relative w-full h-auto lg:min-h-[70vh] flex items-center justify-center pt-2 md:pt-4 lg:pt-6 pb-12 lg:pb-16 overflow-hidden bg-[#F8F8F8] dark:bg-[#1a1a1a]">
        <div className="max-w-[1400px] w-full h-full mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 relative z-10 pt-10 lg:pt-0">
          
          {/* Left Side: Typography & Interaction */}
          <div className="w-full max-w-xl z-20 pt-4 lg:pt-0">
            <h1 className="hero-left-item text-5xl md:text-6xl lg:text-[5rem] font-serif font-black tracking-tighter leading-[1.05] mb-6 text-[#111111] dark:text-white">
              Elevate Your <br /> Style, Embrace <br /> Elegance.
            </h1>
            
            <p className="hero-left-item text-sm md:text-base font-normal tracking-wide text-gray-500 dark:text-slate-300 mb-8 max-w-lg leading-relaxed">
              Discover timeless fashion pieces and premium categories crafted for the modern aesthetic.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hero-glass-search relative w-full max-w-lg mb-8">
              <div className="relative flex items-center bg-white/80 dark:bg-[#2A2A2A] backdrop-blur-xl rounded-[24px] py-2 pl-6 pr-2 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-[#ECECEC] dark:border-white/5 group transition-shadow hover:shadow-[0_10px_40px_rgba(230,57,70,0.1)]">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search categories, brands..." 
                  className="flex-1 bg-transparent border-none outline-none text-sm text-[#111111] dark:text-white placeholder:text-gray-400 font-medium"
                />
                <button type="submit" className="w-12 h-12 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center hover:bg-gradient-to-r hover:from-[#E63946] hover:to-[#ff4d5a] hover:text-white transition-all duration-300 shadow-md">
                  <Search size={18} />
                </button>
              </div>
            </form>

            {/* Popular Categories - Pills */}
            <div className="hero-left-item flex flex-col gap-3 mb-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 dark:text-slate-400">Popular Categories:</span>
              <div className="flex flex-wrap gap-2">
                {['Luxury Fashion', 'Sneakers', 'Electronics', 'Minimalist'].map((tag, i) => (
                  <span key={i} onClick={() => {setSearchQuery(tag); handleSearch({preventDefault:()=>{}});}} className="hero-tag px-5 py-2.5 rounded-[24px] border border-[#ECECEC] dark:border-white/10 text-xs font-semibold bg-white/60 dark:bg-black/20 backdrop-blur-md cursor-pointer hover:border-[#E63946] hover:text-[#E63946] transition-all duration-300 shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Trust Badge at bottom left */}
            <div className="hero-left-item flex items-center gap-4 bg-white/80 dark:bg-black/20 p-3.5 rounded-[24px] w-max backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#ECECEC] dark:border-white/5">
               <div className="flex -space-x-2">
                  <img src="https://i.pravatar.cc/100?img=1" className="w-9 h-9 rounded-full border-2 border-white dark:border-[#1a1a1a] shadow-sm" alt="user" />
                  <img src="https://i.pravatar.cc/100?img=2" className="w-9 h-9 rounded-full border-2 border-white dark:border-[#1a1a1a] shadow-sm" alt="user" />
                  <img src="https://i.pravatar.cc/100?img=3" className="w-9 h-9 rounded-full border-2 border-white dark:border-[#1a1a1a] shadow-sm" alt="user" />
               </div>
               <div>
                 <div className="flex text-[#E63946] mb-1">
                   {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                 </div>
                 <p className="text-[10px] font-bold text-[#111111] dark:text-white uppercase tracking-wider">10,000+ <span className="font-medium text-gray-500">Happy Clients</span></p>
               </div>
            </div>
          </div>

          {/* Right Side: Premium Masonry Grid */}
          <div className="parallax-area relative w-full lg:w-1/2 h-full flex items-center justify-center mt-12 lg:mt-0">
            
            {/* Soft background glow */}
            <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-slate-200/50 dark:bg-slate-800/30 rounded-full blur-[120px] -z-10"></div>
            
            <div className="flex items-center gap-4 lg:gap-6 z-10 w-full max-w-[500px]">
              
              {/* Left Column (Shifted Down) */}
              <div className="flex flex-col gap-4 lg:gap-6 flex-1 mt-16">
                <Link to="/shop?category=Outerwear" className="w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl group relative block">
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-white text-xs font-bold uppercase tracking-widest bg-white/20 border border-white/40 px-5 py-2.5 rounded-full backdrop-blur-md transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">Outerwear</span>
                  </div>
                  <img src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Outerwear" />
                </Link>
                <Link to="/shop?category=Designer%20Bags" className="w-full aspect-square rounded-3xl overflow-hidden shadow-xl group relative block">
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-white text-xs font-bold uppercase tracking-widest bg-white/20 border border-white/40 px-5 py-2.5 rounded-full backdrop-blur-md transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">Designer Bags</span>
                  </div>
                  <img src="/images/brands/hd/card-prada.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Bags" />
                </Link>
              </div>

              {/* Right Column (Shifted Up) */}
              <div className="flex flex-col gap-4 lg:gap-6 flex-1 mb-16">
                <Link to="/shop?category=Luxury%20Shoes" className="w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl group relative block">
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-white text-xs font-bold uppercase tracking-widest bg-white/20 border border-white/40 px-5 py-2.5 rounded-full backdrop-blur-md transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">Luxury Shoes</span>
                  </div>
                  <img src="/shoe6.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Shoes" />
                </Link>
                <Link to="/shop?category=Fine%20Jewelry" className="w-full aspect-square rounded-3xl overflow-hidden shadow-xl group relative block">
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-white text-xs font-bold uppercase tracking-widest bg-white/20 border border-white/40 px-5 py-2.5 rounded-full backdrop-blur-md transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">Fine Jewelry</span>
                  </div>
                  <img src="/trendy-jewelry.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Jewelry" />
                </Link>
              </div>

            </div>
            
          </div>

        </div>
      </section>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-16 mt-16 relative z-20 pb-20">
        
        {/* 2. New Premium Categories Grid */}
        <section className="animate-section mb-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-[#E63946] text-[10px] font-bold uppercase tracking-[0.3em] mb-3 block">Discover</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-black tracking-tight text-[#111111] dark:text-white">Shop by Category</h2>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#111111] dark:text-white hover:text-[#E63946] transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {[
              {name: 'Designer Bags', image: '/images/brands/hd/card-prada.jpg', desc: 'Crafted to perfection'},
              {name: 'Luxury Shoes', image: '/shoe6.jpg', desc: 'Step into elegance'},
              {name: 'Fine Jewelry', image: '/trendy-jewelry.jpg', desc: 'Timeless masterpieces'},
              {name: 'Outerwear', image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800', desc: 'Embrace the season'},
              {name: 'Knitwear', image: '/knit1.jpg', desc: 'Cozy & stylish'},
              {name: 'Watch Collection', image: 'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800', desc: 'Precision & style'},
            ].map((cat, index) => (
              <Link to={`/shop?category=${cat.name}`} key={index} className="group flex flex-col gap-4">
                <div className="w-full aspect-[16/9] rounded-[28px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.06)] relative bg-[#F8F8F8] dark:bg-[#1a1a1a]">
                  <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1.8s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500 z-10"></div>
                  
                  {/* Hover Glass Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                    <span className="bg-white/95 text-[#111111] text-[10px] font-bold uppercase tracking-[0.2em] px-7 py-3 rounded-full shadow-2xl transform translate-y-6 group-hover:translate-y-0 transition-all duration-500">
                      Explore Collection
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-center text-center mt-3">
                  <h3 className="text-xl lg:text-2xl font-serif font-black text-[#111111] dark:text-white mb-1 group-hover:text-[#E63946] transition-colors">{cat.name}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Layout with Sidebar and Grid */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* 4. Sticky Sidebar Filters */}
          <aside className="w-full lg:w-72 flex-shrink-0 animate-section">
            <div className="sticky top-24">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-8">Refine Search</h2>
              
              <div className="space-y-6">
                {/* Status */}
                <div className="border-b border-black/5 dark:border-white/5 pb-6">
                  <div className="flex items-center justify-between cursor-pointer mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest">Status</span>
                    <ChevronDown size={14} />
                  </div>
                  <div className="space-y-3">
                    {['In Stock', 'On Sale', 'Pre-order'].map((item) => (
                      <label key={item} className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-4 h-4 rounded border border-slate-300 dark:border-slate-700 flex items-center justify-center group-hover:border-black dark:group-hover:border-white transition-colors">
                          <Check size={10} className="opacity-0 group-hover:opacity-100" />
                        </div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="border-b border-black/5 dark:border-white/5 pb-6">
                  <div className="flex items-center justify-between cursor-pointer mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest">Price Range</span>
                    <ChevronDown size={14} />
                  </div>
                  <input type="range" className="w-full accent-black dark:accent-white" min="0" max="5000" />
                  <div className="flex justify-between mt-2 text-xs text-slate-500">
                    <span>$0</span>
                    <span>$5000+</span>
                  </div>
                </div>

                {/* Colors */}
                <div className="border-b border-black/5 dark:border-white/5 pb-6">
                  <div className="flex items-center justify-between cursor-pointer mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest">Color</span>
                    <ChevronDown size={14} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['#000000', '#ffffff', '#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#d946ef', '#64748b'].map((color) => (
                      <button key={color} className="w-6 h-6 rounded-full border border-black/10 dark:border-white/20 hover:scale-110 transition-transform" style={{backgroundColor: color}}></button>
                    ))}
                  </div>
                </div>

                <button className="w-full py-3 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-black dark:hover:text-white transition-colors">
                  Reset All Filters
                </button>
              </div>
            </div>
          </aside>

          {/* 3. Categories Grid */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 stagger-cards">
              {gridCategories.map((cat, index) => (
                <Link to={`/shop?category=${cat.name}`} key={index} className="stagger-card group cursor-pointer">
                  <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 bg-slate-100 dark:bg-slate-900">
                    <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold tracking-wide">{cat.name}</h3>
                      <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">{cat.desc}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors">
                      <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 5. Trending Collections */}
        <section className="mt-20 pt-10 border-t border-black/5 dark:border-white/5 trending-section overflow-hidden animate-section">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-serif font-black tracking-tight mb-2">Trending Edits</h2>
              <p className="text-sm text-slate-500">Curated collections for the modern lifestyle.</p>
            </div>
            <Link to="/shop" className="hidden md:flex text-xs font-bold uppercase tracking-widest items-center gap-2 hover:text-slate-500 transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="flex gap-6 w-[200%] trending-scroll pb-8">
            {[
              { id: 1, title: 'The Minimalist Wardrobe', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80' },
              { id: 2, title: 'Summer Escapes', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80' },
              { id: 3, title: 'Streetwear Essentials', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' },
              { id: 4, title: 'Evening Elegance', img: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80' }
            ].map((collection) => (
              <Link to="/shop" key={collection.id} className="relative w-[600px] h-[400px] rounded-2xl overflow-hidden group flex-shrink-0 cursor-pointer">
                <img src={collection.img} alt={collection.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                  <div>
                    <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest mb-2 block">Collection 0{collection.id}</span>
                    <h3 className="text-2xl font-serif font-bold text-white">{collection.title}</h3>
                  </div>
                  <button className="bg-white text-black px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform">
                    Shop Now
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 7. Luxury Promotional Banner (Split Layout) */}
        <section className="mt-16 animate-section">
          <div className="relative rounded-[32px] overflow-hidden flex flex-col md:flex-row shadow-[0_20px_50px_rgba(0,0,0,0.06)] min-h-[350px] md:min-h-[450px] bg-white">
            {/* Left Side - Cream */}
            <div className="w-full md:w-1/2 bg-[#F9F8F6] p-10 md:p-16 flex flex-col justify-center relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Star size={10} className="text-gray-400" />
                <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500">Limited Time Offer</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black tracking-tighter mb-4 text-[#111111]">Spring Sale is Live!</h2>
              <p className="text-gray-600 text-sm max-w-sm mb-8 leading-relaxed font-light">Enjoy up to 40% off on selected luxury collections and exclusive designer pieces.</p>
              <Link to="/shop" className="w-max bg-[#111111] text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors flex items-center gap-2">
                Explore Deals <ArrowRight size={14} />
              </Link>
            </div>
            
            {/* Right Side - Image */}
            <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-full">
              <img src="/clothes_rack.jpg" alt="Spring Sale" className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 cursor-pointer" />
            </div>

            {/* Overlapping Circle Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-40 md:h-40 bg-[#111111] rounded-full flex flex-col items-center justify-center text-white shadow-2xl z-20 border-[8px] border-[#F9F8F6]">
              <span className="text-[10px] font-bold uppercase tracking-widest mb-1 text-gray-300">Up To</span>
              <span className="text-3xl md:text-5xl font-serif font-black">40%</span>
              <span className="text-[10px] font-bold uppercase tracking-widest mt-1 text-gray-300">Off</span>
            </div>
          </div>
        </section>

        {/* 6. Popular Brands */}
        <section className="mt-20 animate-section">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4">Curated Brands</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-60">
            {['Chanel', 'Dior', 'Prada', 'Gucci', 'Celine', 'Saint Laurent'].map((brand) => (
              <div key={brand} className="text-xl md:text-2xl font-serif font-black tracking-tighter uppercase grayscale hover:grayscale-0 hover:scale-110 transition-all duration-300 cursor-pointer">
                {brand}
              </div>
            ))}
          </div>
        </section>

        {/* 8. Why Shop With Us */}
        <section className="mt-20 pt-10 border-t border-black/5 dark:border-white/5 animate-section">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { icon: <ShieldCheck size={24} />, title: 'Premium Quality', desc: 'Authentic guaranteed' },
              { icon: <Truck size={24} />, title: 'Fast Delivery', desc: 'Global express shipping' },
              { icon: <CreditCard size={24} />, title: 'Secure Payment', desc: 'Encrypted checkout' },
              { icon: <RefreshCw size={24} />, title: 'Easy Returns', desc: '14-day return policy' },
              { icon: <Headphones size={24} />, title: '24/7 Support', desc: 'Dedicated concierge' }
            ].map((feature, i) => (
              <div key={i} className="text-center group">
                <div className="w-12 h-12 mx-auto rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center mb-4 text-slate-600 dark:text-slate-400 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors duration-300">
                  {feature.icon}
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2">{feature.title}</h4>
                <p className="text-[10px] text-slate-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Newsletter Section */}
        <section className="mt-16 bg-slate-50 dark:bg-[#111] rounded-[28px] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 md:gap-10 animate-section shadow-sm border border-slate-100 dark:border-white/5">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-serif font-black tracking-tight mb-2 text-[#111111] dark:text-white">Join The Club</h2>
            <p className="text-slate-500 text-xs md:text-sm mb-6 max-w-md">Subscribe to receive early access to new arrivals, exclusive promotions, and editorial content.</p>
            <form className="flex gap-2 max-w-md" onSubmit={(e) => e.preventDefault()}>
              <div className="relative flex-1">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-white dark:bg-black border border-black/10 dark:border-white/10 rounded-full py-2.5 pl-12 pr-4 text-xs md:text-sm outline-none focus:border-black dark:focus:border-white transition-colors"
                />
              </div>
              <button className="bg-black dark:bg-white text-white dark:text-black px-6 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </form>
          </div>
          <div className="w-full md:w-5/12 h-44 md:h-52 rounded-2xl overflow-hidden relative shadow-md group flex-shrink-0">
            <img src="/join_club_banner.jpg" alt="Join The Club" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
        </section>

        {/* 10. Footer CTA */}
        <section className="mt-20 mb-12 text-center animate-section">
          <h2 className="text-4xl md:text-5xl font-serif font-black tracking-tighter mb-8">Ready to Elevate Your Style?</h2>
          <div className="flex items-center justify-center gap-4">
            <Link to="/shop" className="bg-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform">
              Shop New Arrivals
            </Link>
            <Link to="/collections" className="bg-transparent border border-black text-black px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black/5 transition-colors">
              View Collections
            </Link>
          </div>
        </section>
        
      </div>
    </div>
  );
}
