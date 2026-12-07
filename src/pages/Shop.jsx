import { useState, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, Heart, Plus, Search, X } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { products } from '../data/products';
import HeroImage from '../assets/hero_uploaded.jpg';
import { useCart } from '../hooks/useCart';

const COLOR_NAMES = {
  '#000000': 'Onyx Black',
  '#ffffff': 'Ivory White',
  '#d2b48c': 'Sand Beige / Camel',
  '#704226': 'Rich Brown',
  '#6b4226': 'Rich Brown',
  '#166534': 'Forest Green',
  '#15803d': 'Emerald Green',
  '#ff0000': 'Crimson Red',
  '#dc2626': 'Crimson Red',
  '#ffff00': 'Vibrant Yellow',
  '#facc15': 'Vibrant Yellow',
  '#e89cae': 'Blush Pink',
  '#2563eb': 'Royal Blue',
  '#1d4ed8': 'Royal Blue',
};

const getColorLabel = (c) => {
  if (!c) return '';
  return COLOR_NAMES[c.toLowerCase()] || c;
};

export function Shop() {
  const container = useRef();
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search')?.toLowerCase() || '';
  const [activeSort, setActiveSort] = useState('Newest');
  const [activeCategory, setActiveCategory] = useState('All Pieces');
  const [activeColor, setActiveColor] = useState(null);
  const [visibleCount, setVisibleCount] = useState(15);
  const [loading, setLoading] = useState(false);
  const [likedItems, setLikedItems] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [selectedProductColors, setSelectedProductColors] = useState({});

  const handleProductColorSelect = (productId, colorHex, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setSelectedProductColors(prev => ({
      ...prev,
      [productId]: colorHex
    }));
  };

  const openQuickView = (e, product) => {
    e.preventDefault();
    setQuickViewProduct(product);
  };
  
  // Products are now imported from ../data/products.js

  useGSAP(() => {
    gsap.from('.shop-banner-card', {
      y: 40,
      opacity: 0,
      scale: 0.98,
      duration: 1.2,
      ease: 'power3.out'
    });

    gsap.from('.shop-header-text', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 0.2
    });

    // Parallax disabled to prevent excessive zoom
    // gsap.to('.img-parallax-banner', {
    //   yPercent: -15,
    //   ease: 'none',
    //   scrollTrigger: {
    //     trigger: '.img-parallax-banner',
    //     start: 'top bottom',
    //     end: 'bottom top',
    //     scrub: true
    //   }
    // });

    gsap.from('.product-card', {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.05,
      ease: 'power3.out',
      delay: 0.2
    });
  }, { scope: container });

  const handleLoadMore = () => {
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
      setVisibleCount(prev => Math.min(prev + 3, products.length));
      setLoading(false);
      
      // Animate the newly added cards
      setTimeout(() => {
        gsap.fromTo('.product-card:nth-child(n+' + (visibleCount + 1) + ')', 
          { y: 50, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
        );
      }, 50);
    }, 800);
  };

  // Filter products based on activeCategory, activeColor, and search query
  const filteredProducts = products.filter(p => {
    if (searchQuery) {
      const match = p.name.toLowerCase().includes(searchQuery) || p.category.toLowerCase().includes(searchQuery);
      if (!match) return false;
    }
    if (activeCategory !== 'All Pieces' && p.category !== activeCategory) return false;
    if (activeColor) {
      // If product has colors, check if it includes activeColor
      if (p.colors && p.colors.length > 0) {
        if (!p.colors.includes(activeColor)) return false;
      }
    }
    return true;
  });

  return (
    <div ref={container} className="bg-white dark:bg-[#0a0a0a] min-h-screen text-slate-900 dark:text-white pt-16 pb-32">
      
      {/* Elegant Split Editorial Banner */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-16 mb-20">
        <div className="shop-banner-card flex flex-col md:flex-row items-stretch justify-between bg-[#fcfcfc] dark:bg-[#111] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-200/80 dark:border-white/10 overflow-hidden lg:min-h-[45vh]">
           
           {/* Left Typography Side */}
           <div className="w-full md:w-1/2 flex flex-col justify-center relative p-8 md:p-12 lg:p-16">
              {/* Decorative subtle element */}
              <div className="absolute top-6 left-6 md:top-8 md:left-8 w-12 h-12 border-t border-l border-black/10 dark:border-white/10" />
              
              <p className="shop-header-text text-[9px] font-bold tracking-[0.4em] uppercase text-slate-400 mb-4 mt-2">
                 New Season
              </p>
              <h1 className="shop-header-text text-4xl md:text-5xl lg:text-7xl font-serif font-black tracking-tighter uppercase leading-[0.9] mb-4 text-black dark:text-white">
                 The <br/> <span className="italic font-light text-slate-500">Collection</span>
              </h1>
              <p className="shop-header-text text-[11px] md:text-xs font-sans font-light tracking-wide text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                 Discover our curated selection of uncompromising luxury. A definitive guide to modern sartorial elegance, crafted for the season ahead.
              </p>
           </div>

           {/* Right Image Side */}
           <div className="w-full md:w-1/2 relative group overflow-hidden bg-slate-100 min-h-[50vh] md:min-h-full">
              <div className="absolute inset-0 bg-black/5 z-10 group-hover:bg-black/0 transition-colors duration-700 pointer-events-none" />
              <img 
                src={HeroImage}
                alt="Editorial Campaign" 
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
              />
           </div>

        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-12">
        
        {/* Sidebar Filters - Awwwards Style */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="sticky top-32">
            <div className="flex justify-between items-end mb-12 pb-4 border-b-2 border-black dark:border-white">
              <span className="text-sm font-serif italic tracking-widest text-slate-500">Refine</span>
              <Filter size={20} strokeWidth={1} />
            </div>

            {/* Category Filter */}
            <div className="mb-12 group">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-4">
                Categories
                <div className="flex-1 h-[1px] bg-black/10 dark:bg-white/10 group-hover:bg-black/30 transition-colors" />
              </h3>
              <ul className="space-y-4">
                {['All Pieces', 'Outerwear', 'Dresses', 'Knitwear', 'Bottoms', 'Accessories', 'Shoes', 'Bags', 'Handwatches'].map((cat) => (
                  <li key={cat} className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveCategory(cat); setVisibleCount(6); }}>
                    <div className={`w-1.5 h-1.5 rounded-full transition-all ${activeCategory === cat ? 'bg-black dark:bg-white scale-100' : 'bg-transparent scale-0'}`} />
                    <button className={`text-sm tracking-wide transition-all duration-300 hover:translate-x-2 ${activeCategory === cat ? 'font-bold text-black dark:text-white' : 'font-light text-slate-400 hover:text-black dark:hover:text-white'}`}>
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Color Filter */}
            <div className="mb-12 group">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] flex items-center gap-4 flex-1">
                  Color
                  <div className="flex-1 h-[1px] bg-black/10 dark:bg-white/10 group-hover:bg-black/30 transition-colors" />
                </h3>
                {activeColor && (
                  <button 
                    onClick={() => setActiveColor(null)} 
                    className="text-[10px] uppercase font-bold tracking-widest text-slate-400 hover:text-black dark:hover:text-white transition-colors ml-2"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="flex gap-3 flex-wrap">
                {[
                  { hex: '#000000', label: 'Black' },
                  { hex: '#ffffff', label: 'White' },
                  { hex: '#d2b48c', label: 'Sand Beige / Camel' },
                  { hex: '#8b7355', label: 'Mocha' },
                  { hex: '#4a5568', label: 'Slate' }
                ].map((item, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveColor(activeColor === item.hex ? null : item.hex)}
                    className={`w-9 h-9 rounded-full border border-black/15 dark:border-white/20 shadow-sm hover:shadow-md hover:scale-110 transition-all duration-300 relative group/color ${activeColor === item.hex ? 'scale-110' : ''}`} 
                    style={{ backgroundColor: item.hex }} 
                    aria-label={`Filter by ${item.label}`}
                    title={item.label}
                  >
                    {/* Ring indicator on hover or active */}
                    <div className={`absolute inset-[-4px] rounded-full border transition-colors duration-300 ${activeColor === item.hex ? 'border-black dark:border-white' : 'border-transparent group-hover/color:border-black/30 dark:group-hover/color:border-white/30'}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-12 group">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-4">
                Price
                <div className="flex-1 h-[1px] bg-black/10 dark:bg-white/10 group-hover:bg-black/30 transition-colors" />
              </h3>
              <div className="relative pt-4">
                {/* Custom minimalist range slider look */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[1px] bg-black/20 dark:bg-white/20 pointer-events-none" />
                <input type="range" className="w-full appearance-none bg-transparent accent-black dark:accent-white h-2 relative z-10 cursor-pointer opacity-0" />
                
                {/* Fake thumb for aesthetic */}
                <div className="w-4 h-4 rounded-full bg-black dark:bg-white absolute top-1/2 -translate-y-1/2 left-1/4 shadow-lg pointer-events-none" />
              </div>
              <div className="flex justify-between mt-6 text-xs font-sans tracking-widest text-slate-500">
                <span>$0</span>
                <span>$2,500+</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="flex-1">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-10 pb-4 border-b border-black/10 dark:border-white/10">
            <span className="text-sm font-medium text-slate-500">Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length} results</span>
            <div className="relative group cursor-pointer flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]">
              Sort By: {activeSort} <ChevronDown size={14} />
              <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-[#1a1a1a] border border-black/5 dark:border-white/5 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 rounded-md">
                 {['Newest', 'Price: High to Low', 'Price: Low to High'].map(sort => (
                   <div 
                     key={sort} 
                     onClick={() => setActiveSort(sort)}
                     className="px-6 py-4 text-xs tracking-widest uppercase hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                   >
                     {sort}
                   </div>
                 ))}
              </div>
            </div>
          </div>

          {/* Grid - Keyed by activeCategory to re-trigger animations */}
          <div key={activeCategory} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
            {filteredProducts.slice(0, visibleCount).map((item) => {
              const currentColor = selectedProductColors[item._id] || (item.colors ? item.colors[0] : null);
              const displayImg1 = (item.colorImages && currentColor && item.colorImages[currentColor]) ? item.colorImages[currentColor] : item.img1;
              const displayImg2 = (item.colorImages && currentColor && item.colorImages[currentColor]) ? item.colorImages[currentColor] : item.img2;

              return (
                <div key={item._id} className="product-card group relative">
                  {/* Image Wrapper */}
                  <Link to={`/product/${item._id}`} className="block relative aspect-[3/4] bg-slate-100 dark:bg-slate-900 rounded-2xl overflow-hidden">
                    <img 
                      key={displayImg1}
                      src={displayImg1} 
                      alt={item.name} 
                      className={`absolute inset-0 w-full h-full transition-all duration-700 opacity-100 group-hover:opacity-0 ${item.imageFit || 'object-cover'} ${item.imagePosition || 'object-center'}`} 
                    />
                    
                    {/* Pose change / secondary image on hover */}
                    <img 
                      key={`${displayImg2}-hover`}
                      src={displayImg2} 
                      alt={`${item.name} Hover`} 
                      className={`absolute inset-0 w-full h-full origin-top transition-all duration-700 opacity-0 group-hover:opacity-100 scale-125 ${item.imageFit || 'object-cover'} ${item.imagePosition || 'object-center'}`} 
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                      {item.price > 1000 && <span className="bg-black text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">Premium</span>}
                    </div>
                  </Link>

                  {/* Overlay for Floating Actions */}
                  <div className="absolute top-0 left-0 w-full aspect-[3/4] pointer-events-none p-4 flex flex-col justify-between z-20">
                     {/* Top area for icons */}
                     <div className="flex justify-end">
                        <div className="flex flex-col gap-3 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 pointer-events-auto">
                          <button onClick={(e) => toggleLike(e, item._id)} className="w-11 h-11 bg-white/95 backdrop-blur-md flex items-center justify-center rounded-full shadow-md hover:bg-black hover:text-white transition-colors text-black">
                            <Heart size={18} strokeWidth={1.5} fill={likedItems.includes(item._id) ? "#ef4444" : "none"} color={likedItems.includes(item._id) ? "#ef4444" : "currentColor"} className="transition-colors duration-300" />
                          </button>
                          <button onClick={(e) => openQuickView(e, item)} className="w-11 h-11 bg-white/95 backdrop-blur-md flex items-center justify-center rounded-full shadow-md hover:bg-black hover:text-white transition-colors text-black">
                            <Search size={18} strokeWidth={1.5} />
                          </button>
                        </div>
                     </div>
                     
                     {/* Bottom area for Quick Add */}
                     <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-auto">
                       <button onClick={() => addToCart({ id: item._id, _id: item._id, name: item.name, title: item.name, price: item.price, image: displayImg1, img: displayImg1, selectedColor: currentColor, category: item.category })} className="w-full py-4 bg-[#fcfcfc] text-black font-bold text-[11px] uppercase tracking-widest rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer">
                         <Plus size={16} strokeWidth={2} /> QUICK ADD
                       </button>
                     </div>
                  </div>

                  {/* Info & Interactive Color Swatches */}
                  <div className="pt-6 relative z-10">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-serif text-xl">{item.name}</h3>
                      <span className="font-sans font-medium">${item.price}</span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-xs font-bold tracking-[0.2em] uppercase text-slate-500">{item.category}</p>
                      
                      {/* Product interactive color swatches */}
                      {item.colors && item.colors.length > 0 && (
                        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          {item.colors.map((c) => {
                            const isSelected = currentColor === c;
                            const colorTitle = getColorLabel(c);
                            return (
                              <button
                                key={c}
                                onClick={(e) => handleProductColorSelect(item._id, c, e)}
                                title={colorTitle}
                                aria-label={`Select ${colorTitle}`}
                                className={`w-4 h-4 rounded-full border border-black/20 dark:border-white/20 transition-all duration-200 cursor-pointer relative ${
                                  isSelected ? 'scale-125 ring-2 ring-black dark:ring-white ring-offset-1' : 'hover:scale-110 opacity-70 hover:opacity-100'
                                }`}
                                style={{ backgroundColor: c }}
                              />
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Load More Logic */}
          {visibleCount < filteredProducts.length && (
            <div className="mt-24 flex justify-center">
              <button 
                onClick={handleLoadMore}
                disabled={loading}
                className="px-12 py-5 border border-black dark:border-white text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors rounded-sm disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-black border-t-transparent dark:border-white dark:border-t-transparent rounded-full"></span>
                    Loading...
                  </>
                ) : 'Load More'}
              </button>
            </div>
          )}
          
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer transition-opacity duration-300" onClick={() => setQuickViewProduct(null)} />
          <div className="bg-white dark:bg-[#111] w-full max-w-5xl rounded-2xl overflow-hidden relative z-10 flex flex-col md:flex-row shadow-2xl scale-100 transition-transform duration-300 max-h-[90vh]">
             
             {/* Close Button */}
             <button onClick={() => setQuickViewProduct(null)} className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-black/10 dark:bg-white/10 backdrop-blur-md rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors text-black dark:text-white">
               <X size={20} />
             </button>
             
             {/* Image Side */}
             <div className="w-full md:w-1/2 aspect-[4/5] md:aspect-auto relative bg-slate-100 dark:bg-slate-900">
                {(() => {
                  const qvColor = selectedProductColors[quickViewProduct._id] || (quickViewProduct.colors ? quickViewProduct.colors[0] : null);
                  const qvImg = (quickViewProduct.colorImages && qvColor && quickViewProduct.colorImages[qvColor]) ? quickViewProduct.colorImages[qvColor] : quickViewProduct.img1;
                  return (
                    <img 
                      key={qvImg} 
                      src={qvImg} 
                      className="absolute inset-0 w-full h-full object-contain object-center transition-opacity duration-300" 
                      alt={quickViewProduct.name} 
                    />
                  );
                })()}
             </div>
             
             {/* Content Side */}
             <div className="p-8 md:p-12 w-full md:w-1/2 flex flex-col justify-center overflow-y-auto">
                <p className="text-xs font-bold tracking-widest uppercase text-slate-500 mb-2">{quickViewProduct.category}</p>
                <h2 className="text-3xl md:text-5xl font-serif mb-4 text-black dark:text-white leading-tight">{quickViewProduct.name}</h2>
                <p className="text-xl font-sans font-medium mb-6 text-black dark:text-white">${quickViewProduct.price}</p>
                
                {/* Quick View Color Swatches */}
                {quickViewProduct.colors && quickViewProduct.colors.length > 0 && (
                  <div className="mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 block mb-3">
                      Color: <strong className="text-black dark:text-white capitalize">
                        {getColorLabel(selectedProductColors[quickViewProduct._id] || quickViewProduct.colors[0])}
                      </strong>
                    </span>
                    <div className="flex gap-3">
                      {quickViewProduct.colors.map((c) => {
                        const currentC = selectedProductColors[quickViewProduct._id] || quickViewProduct.colors[0];
                        const isSelected = currentC === c;
                        return (
                          <button
                            key={c}
                            onClick={() => handleProductColorSelect(quickViewProduct._id, c)}
                            className={`w-7 h-7 rounded-full border border-black/20 dark:border-white/20 transition-all duration-200 cursor-pointer ${
                              isSelected ? 'scale-110 ring-2 ring-black dark:ring-white ring-offset-2' : 'hover:scale-105 opacity-80'
                            }`}
                            style={{ backgroundColor: c }}
                            title={getColorLabel(c)}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}
                
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-relaxed font-light">
                  {quickViewProduct.description || "Experience uncompromising luxury with this exquisite piece. Meticulously designed for the modern wardrobe, offering unparalleled elegance and sophistication."}
                </p>
                
                <div className="flex gap-4 mb-8">
                  <button 
                    onClick={() => {
                      const qvColor = selectedProductColors[quickViewProduct._id] || (quickViewProduct.colors ? quickViewProduct.colors[0] : null);
                      const qvImg = (quickViewProduct.colorImages && qvColor && quickViewProduct.colorImages[qvColor]) ? quickViewProduct.colorImages[qvColor] : quickViewProduct.img1;
                      addToCart({ 
                        id: quickViewProduct._id, 
                        _id: quickViewProduct._id, 
                        name: quickViewProduct.name, 
                        title: quickViewProduct.name, 
                        price: quickViewProduct.price, 
                        image: qvImg, 
                        img: qvImg, 
                        selectedColor: qvColor, 
                        category: quickViewProduct.category 
                      });
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 py-4 bg-black text-white dark:bg-white dark:text-black font-bold uppercase text-xs tracking-widest hover:scale-[1.02] transition-transform rounded-lg shadow-xl cursor-pointer"
                  >
                    Add to Cart
                  </button>
                  <button onClick={(e) => toggleLike(e, quickViewProduct._id)} className="w-14 h-14 flex items-center justify-center border border-black/10 dark:border-white/10 rounded-lg hover:border-black dark:hover:border-white transition-colors text-black dark:text-white shrink-0 cursor-pointer">
                    <Heart size={22} fill={likedItems.includes(quickViewProduct._id) ? "#ef4444" : "none"} color={likedItems.includes(quickViewProduct._id) ? "#ef4444" : "currentColor"} className="transition-colors duration-300" />
                  </button>
                </div>
                
                <div className="pt-6 border-t border-black/5 dark:border-white/5 text-center">
                  <Link to={`/product/${quickViewProduct._id}`} className="text-xs font-bold uppercase tracking-widest underline text-slate-500 hover:text-black dark:hover:text-white transition-colors" onClick={() => setQuickViewProduct(null)}>
                    View Full Details
                  </Link>
                </div>
             </div>
          </div>
        </div>
      )}

    </div>
  );
}
