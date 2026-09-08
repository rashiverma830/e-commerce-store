import { useParams, Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Heart, Plus, Minus } from 'lucide-react';
import { toast } from 'sonner';
import { products } from '../data/products';
import { useCart } from '../hooks/useCart';

gsap.registerPlugin(ScrollTrigger);

export function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accordionOpen, setAccordionOpen] = useState(null);
  
  const container = useRef();
  const imageContainerRef = useRef();

  // Fake product for demonstration if API fails or for frontend showcasing
  const fallbackProduct = {
    _id: id || "1",
    name: "Structured Wool Blazer",
    category: "Outerwear",
    price: 1250,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=1600&q=80",
    description: "Impeccably tailored from premium Italian wool, this structured blazer redefines modern tailoring. Featuring sharp padded shoulders, a nipped-in waist, and minimalist concealed closures for an uninterrupted silhouette.",
    materials: "100% Virgin Wool. Lining: 100% Silk.",
    care: "Dry clean only. Do not bleach. Cool iron if needed."
  };

  useEffect(() => {
    // Find product from centralized data
    const foundProduct = products.find(p => p._id.toString() === id?.toString());
    
    if (foundProduct) {
      setProduct({
        ...foundProduct,
        image: foundProduct.img1, // Map img1 to image for the detail view
        images: foundProduct.images || [foundProduct.img1, foundProduct.img2],
        colors: foundProduct.colors || ["#000000"],
        description: foundProduct.description || fallbackProduct.description,
        materials: foundProduct.materials || fallbackProduct.materials,
        care: foundProduct.care || fallbackProduct.care
      });
      // Set default color
      setSelectedColor(foundProduct.colors ? foundProduct.colors[0] : "#000000");
      setSelectedSize(foundProduct.category === 'Shoes' ? '6' : 'M');
    } else {
      setProduct({
        ...fallbackProduct,
        images: [fallbackProduct.image, fallbackProduct.image, fallbackProduct.image],
        colors: ["#000000", "#ffffff"]
      });
      setSelectedColor("#000000");
      setSelectedSize("M");
    }
    
    // Slight delay to allow entrance animations to register properly
    setTimeout(() => setLoading(false), 300);
  }, [id]);

  useGSAP(() => {
    if (product && !loading) {
      // Stunning entry animation
      const tl = gsap.timeline();
      
      tl.from('.awwwards-title-char', {
        yPercent: 100,
        opacity: 0,
        rotate: 5,
        duration: 1.2,
        stagger: 0.05,
        ease: 'power4.out',
      })
      .from('.awwwards-meta', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      }, "-=0.8")
      .from('.awwwards-image', {
        scale: 1.1,
        opacity: 0,
        duration: 1.5,
        ease: 'expo.out'
      }, "-=1.2")
      .from('.awwwards-action', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out'
      }, "-=1");
    }
  }, { scope: container, dependencies: [product, loading] });

  const toggleAccordion = (idx) => {
    setAccordionOpen(accordionOpen === idx ? null : idx);
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-white dark:bg-[#0a0a0a]">
      <div className="text-sm font-sans tracking-[0.4em] uppercase animate-pulse">Curating...</div>
    </div>
  );

  return (
    <div ref={container} className="bg-white dark:bg-[#0a0a0a] min-h-screen text-slate-900 dark:text-white pt-24">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8 lg:px-12">
        {/* Breadcrumbs */}
        <div className="awwwards-meta flex items-center gap-4 text-[10px] tracking-[0.3em] uppercase font-bold text-slate-400 mb-12 lg:mb-20">
          <Link to="/" className="hover:text-black dark:hover:text-white transition-colors">Home</Link>
          <ChevronRight size={10} strokeWidth={2} />
          <Link to="/shop" className="hover:text-black dark:hover:text-white transition-colors">Shop</Link>
          <ChevronRight size={10} strokeWidth={2} />
          <span className="text-black dark:text-white">{product.category}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          
          {/* Left: Sticky Details & Actions */}
          <div className="w-full lg:w-[40%] flex flex-col justify-between">
            <div className="sticky top-32 pb-12">
              
              {/* Splitting Title for GSAP Stagger */}
              <div className="overflow-hidden mb-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black uppercase tracking-tighter leading-none flex flex-wrap">
                  {product.name.split(' ').map((word, i) => (
                    <span key={i} className="overflow-hidden inline-block mr-4 mb-2">
                       <span className="inline-block awwwards-title-char">{word}</span>
                    </span>
                  ))}
                </h1>
              </div>

              <p className="awwwards-meta text-2xl font-sans tracking-widest font-medium mb-12">
                ${parseFloat(product.price).toFixed(2)}
              </p>
              
              <p className="awwwards-meta text-sm font-sans font-light tracking-wide text-slate-500 dark:text-slate-400 leading-relaxed mb-16 max-w-md">
                {product.description}
              </p>

              {/* Color Selector */}
              {product.colors && (
                <div className="awwwards-action mb-8 max-w-md">
                  <div className="flex justify-between items-end mb-4 border-b border-black/10 dark:border-white/10 pb-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">Select Color</span>
                  </div>
                  <div className="flex gap-4">
                    {product.colors.map(color => (
                      <button 
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-full border border-black/10 dark:border-white/10 shadow-sm relative transition-all duration-300 ${
                          selectedColor === color ? 'scale-110 shadow-md' : 'hover:scale-110 hover:shadow-md'
                        }`}
                        style={{ backgroundColor: color }}
                        aria-label={`Select color ${color}`}
                      >
                        <div className={`absolute inset-[-6px] rounded-full border transition-all duration-300 ${
                          selectedColor === color ? 'border-black dark:border-white' : 'border-transparent'
                        }`} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Bespoke Size Selector */}
              <div className="awwwards-action mb-16 max-w-md">
                <div className="flex justify-between items-end mb-6 border-b border-black/10 dark:border-white/10 pb-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">Select Size</span>
                  <button className="text-[10px] font-bold uppercase tracking-[0.3em] hover:text-slate-500 transition-colors">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-4">
                  {(product.category === 'Shoes' ? ['3', '4', '5', '6', '7', '8', '9', '10'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL']).map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`relative w-12 h-12 flex items-center justify-center font-sans font-medium text-xs tracking-widest transition-all duration-500 overflow-hidden group ${
                        selectedSize === size ? 'text-white dark:text-black' : 'text-slate-500 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      <span className="relative z-10">{size}</span>
                      {/* Animated background fill */}
                      <div className={`absolute inset-0 bg-black dark:bg-white transition-transform duration-500 origin-bottom ${
                        selectedSize === size ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-[0.1]'
                      }`} />
                      {/* Border */}
                      <div className="absolute inset-0 border border-black/10 dark:border-white/10" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="awwwards-action flex gap-4 max-w-md mb-20">
                <button 
                  onClick={() => {
                    addToCart({ ...product, selectedColor, selectedSize });
                    toast.success('Added to bag');
                  }}
                  className="flex-1 bg-black dark:bg-white text-white dark:text-black h-16 font-sans font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-slate-900 dark:hover:bg-slate-100 transition-colors flex items-center justify-center gap-3 group"
                >
                  Add to Bag
                  <span className="w-4 h-[1px] bg-white dark:bg-black group-hover:translate-x-2 transition-transform duration-300" />
                </button>
                <button className="w-16 h-16 flex items-center justify-center border border-black/10 dark:border-white/10 hover:border-black dark:hover:border-white transition-colors group">
                  <Heart size={20} strokeWidth={1} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Custom Accordion Details */}
              <div className="awwwards-action max-w-md border-t border-black/10 dark:border-white/10">
                {[
                  { title: "Materials & Care", content: `${product.materials}\n${product.care}` },
                  { title: "Shipping & Returns", content: "Complimentary express shipping on all orders. Free returns within 30 days of delivery." }
                ].map((item, idx) => (
                  <div key={idx} className="border-b border-black/10 dark:border-white/10 overflow-hidden">
                    <button 
                      onClick={() => toggleAccordion(idx)}
                      className="w-full py-6 flex justify-between items-center text-xs font-bold uppercase tracking-[0.2em] hover:text-slate-500 transition-colors"
                    >
                      {item.title}
                      <span className="relative w-3 h-3 flex items-center justify-center">
                        <span className={`absolute w-full h-[1px] bg-current transition-transform duration-500 ${accordionOpen === idx ? 'rotate-180' : ''}`} />
                        <span className={`absolute h-full w-[1px] bg-current transition-transform duration-500 ${accordionOpen === idx ? 'rotate-90 scale-0' : ''}`} />
                      </span>
                    </button>
                    <div 
                      className="grid transition-all duration-500 ease-in-out"
                      style={{ gridTemplateRows: accordionOpen === idx ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                         <p className="text-sm font-sans font-light tracking-wide text-slate-500 dark:text-slate-400 leading-relaxed pb-6 whitespace-pre-wrap">
                           {item.content}
                         </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Right: Professional Single Card Animated Gallery */}
          <div className="w-full lg:w-[60%] flex flex-col gap-6">
            
            {/* The Main Card */}
            <div className="w-full h-[60vh] lg:h-[80vh] rounded-3xl overflow-hidden relative bg-slate-50 dark:bg-[#111] shadow-2xl group">
               <img 
                 key={activeImageIndex} 
                 src={product.images[activeImageIndex]} 
                 alt={`${product.name} view`} 
                 className="absolute inset-0 w-full h-full object-cover object-center animate-in fade-in zoom-in-95 duration-700"
               />
               
               {/* Controls */}
               <div className="absolute inset-0 flex items-center justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button 
                    onClick={() => setActiveImageIndex(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
                    className="w-12 h-12 rounded-full bg-white/90 dark:bg-black/90 backdrop-blur shadow-lg text-black dark:text-white flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Previous image"
                  >
                    <ChevronRight size={24} className="rotate-180" />
                  </button>
                  <button 
                    onClick={() => setActiveImageIndex(prev => prev === product.images.length - 1 ? 0 : prev + 1)}
                    className="w-12 h-12 rounded-full bg-white/90 dark:bg-black/90 backdrop-blur shadow-lg text-black dark:text-white flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Next image"
                  >
                    <ChevronRight size={24} />
                  </button>
               </div>

               {/* Pagination Dots */}
               <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
                 {product.images.map((_, idx) => (
                   <button 
                     key={idx}
                     onClick={() => setActiveImageIndex(idx)}
                     className={`h-1.5 rounded-full transition-all duration-500 ${
                       activeImageIndex === idx ? 'w-8 bg-black dark:bg-white' : 'w-2 bg-black/40 dark:bg-white/40 hover:bg-black/60 dark:hover:bg-white/60'
                     }`}
                     aria-label={`Go to image ${idx + 1}`}
                   />
                 ))}
               </div>
            </div>
            
            {/* Elegant Mini Thumbnails Below Card */}
            <div className="flex justify-center lg:justify-start gap-4 overflow-x-auto hide-scrollbar pt-2">
              {product.images.map((img, idx) => (
                 <button 
                   key={idx}
                   onClick={() => setActiveImageIndex(idx)}
                   className={`w-20 h-28 flex-shrink-0 rounded-2xl overflow-hidden relative transition-all duration-300 ${
                     activeImageIndex === idx ? 'ring-2 ring-offset-2 ring-black dark:ring-white scale-105' : 'opacity-60 hover:opacity-100'
                   }`}
                 >
                   <img src={img} className="w-full h-full object-cover" alt={`Thumbnail ${idx + 1}`} />
                 </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
