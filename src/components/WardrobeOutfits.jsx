import React from 'react';
import { Link } from 'react-router-dom';

export function WardrobeOutfits() {
  const essentials = [
    { 
      name: 'T-Shirts', 
      img: '/images/wardrobe/color-tshirt.png', 
      link: '/shop?category=t-shirts',
      imgHeight: 'h-24 sm:h-28 md:h-30'
    },
    { 
      name: 'Shirts', 
      img: '/images/wardrobe/color-shirt.png', 
      link: '/shop?category=shirts',
      imgHeight: 'h-28 sm:h-32 md:h-36'
    },
    { 
      name: 'Knitwear', 
      img: '/images/wardrobe/color-knit.png', 
      link: '/shop?category=knitwear',
      imgHeight: 'h-24 sm:h-28 md:h-32'
    },
    { 
      name: 'Trousers', 
      img: '/images/wardrobe/color-trouser.png', 
      link: '/shop?category=trousers',
      imgHeight: 'h-32 sm:h-38 md:h-44'
    },
    { 
      name: 'Outerwear', 
      img: '/images/wardrobe/color-outerwear.png', 
      link: '/shop?category=outerwear',
      imgHeight: 'h-28 sm:h-34 md:h-40'
    },
  ];

  return (
    <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-12 max-w-[1500px] mx-auto">
      {/* Top Banner: One Wardrobe. Endless Outfits. (#f4f4f4 clean neutral matching screenshot) */}
      <div className="bg-[#F2F2F2] dark:bg-[#181818] rounded-2xl md:rounded-[24px] py-6 sm:py-7 md:py-8 px-6 sm:px-8 lg:px-10 shadow-sm fade-up mb-6 md:mb-8 border border-neutral-200/50 dark:border-neutral-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <span className="text-[10px] sm:text-[11px] font-sans font-medium tracking-[0.25em] text-neutral-600 dark:text-neutral-400 uppercase">
              MIX. MATCH. STYLE.
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-serif font-normal text-neutral-900 dark:text-white tracking-tight leading-[1.12] mt-2 mb-2 sm:mb-2.5">
              One Wardrobe.<br />Endless Outfits.
            </h2>
            <p className="text-xs sm:text-[13px] font-sans text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 sm:mb-5 max-w-sm">
              Build your look with timeless pieces from our newest collection.
            </p>
            <div>
              <Link 
                to="/shop" 
                className="inline-flex items-center gap-2.5 bg-black hover:bg-neutral-800 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-[6px] text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>SHOP THE LOOK</span>
                <span className="text-xs font-light">→</span>
              </Link>
            </div>
          </div>

          {/* Right Equation Column: 4 Clean White Cards */}
          <div className="lg:col-span-8 min-w-0 overflow-x-auto py-2 px-1">
            <div className="flex items-center gap-2.5 sm:gap-3.5 xl:gap-5 w-fit mx-auto lg:ml-auto lg:mr-0">
            {/* Card 1: Linen Shirt */}
            <Link 
              to="/shop?category=shirts" 
              className="group flex-shrink-0 w-[120px] sm:w-[135px] xl:w-[155px] bg-white dark:bg-[#222222] rounded-[16px] sm:rounded-[20px] p-2.5 sm:p-3 pb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center"
            >
              <div className="w-full aspect-[4/5] rounded-[12px] overflow-hidden flex items-center justify-center bg-transparent">
                <img 
                  src="/images/wardrobe/color-shirt.png" 
                  alt="Linen Shirt" 
                  className="w-full h-full object-contain filter grayscale hover:grayscale-0 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                />
              </div>
              <span className="text-xs sm:text-[13px] font-sans font-medium text-neutral-900 dark:text-neutral-100 mt-2 sm:mt-2.5 whitespace-nowrap">
                Linen Shirt
              </span>
            </Link>

            {/* Plus */}
            <span className="text-neutral-500 dark:text-neutral-400 font-light text-xl sm:text-2xl select-none px-0.5">
              +
            </span>

            {/* Card 2: Tailored Trouser */}
            <Link 
              to="/shop?category=trousers" 
              className="group flex-shrink-0 w-[120px] sm:w-[135px] xl:w-[155px] bg-white dark:bg-[#222222] rounded-[16px] sm:rounded-[20px] p-2.5 sm:p-3 pb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center"
            >
              <div className="w-full aspect-[4/5] rounded-[12px] overflow-hidden flex items-center justify-center bg-transparent">
                <img 
                  src="/images/wardrobe/color-trouser.png" 
                  alt="Tailored Trouser" 
                  className="w-full h-full object-contain filter grayscale hover:grayscale-0 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                />
              </div>
              <span className="text-xs sm:text-[13px] font-sans font-medium text-neutral-900 dark:text-neutral-100 mt-2 sm:mt-2.5 whitespace-nowrap">
                Tailored Trouser
              </span>
            </Link>

            {/* Plus */}
            <span className="text-neutral-500 dark:text-neutral-400 font-light text-xl sm:text-2xl select-none px-0.5">
              +
            </span>

            {/* Card 3: Blazer */}
            <Link 
              to="/shop?category=outerwear" 
              className="group flex-shrink-0 w-[120px] sm:w-[135px] xl:w-[155px] bg-white dark:bg-[#222222] rounded-[16px] sm:rounded-[20px] p-2.5 sm:p-3 pb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center"
            >
              <div className="w-full aspect-[4/5] rounded-[12px] overflow-hidden flex items-center justify-center bg-transparent">
                <img 
                  src="/images/wardrobe/color-blazer.png" 
                  alt="Blazer" 
                  className="w-full h-full object-contain filter grayscale hover:grayscale-0 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                />
              </div>
              <span className="text-xs sm:text-[13px] font-sans font-medium text-neutral-900 dark:text-neutral-100 mt-2 sm:mt-2.5 whitespace-nowrap">
                Blazer
              </span>
            </Link>

            {/* Equals */}
            <span className="text-neutral-500 dark:text-neutral-400 font-light text-xl sm:text-2xl select-none px-0.5">
              =
            </span>

            {/* Card 4: Complete Look */}
            <Link 
              to="/shop" 
              className="group flex-shrink-0 w-[130px] sm:w-[145px] xl:w-[170px] bg-white dark:bg-[#222222] rounded-[16px] sm:rounded-[20px] p-2 sm:p-2.5 pb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center"
            >
              <div className="w-full aspect-[3/4] rounded-[12px] overflow-hidden bg-[#efefef] dark:bg-neutral-800">
                <img 
                  src="/images/wardrobe/color-complete-model.webp" 
                  alt="Complete Look" 
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                />
              </div>
              <span className="text-xs sm:text-[13px] font-sans font-medium text-neutral-900 dark:text-neutral-100 mt-2 sm:mt-2.5 whitespace-nowrap">
                Complete Look
              </span>
            </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Wardrobe Essentials (Left) + Bundle & Save (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
        {/* Left: Wardrobe Essentials with White Background */}
        <div className="lg:col-span-6 bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm fade-up">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-sans font-bold tracking-[0.2em] text-neutral-900 dark:text-neutral-100 uppercase">
              WARDROBE ESSENTIALS
            </h3>
            <Link to="/shop" className="text-[11px] font-sans font-medium tracking-widest text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white uppercase flex items-center gap-1.5 transition-colors">
              <span>VIEW ALL</span>
              <span className="text-xs">→</span>
            </Link>
          </div>

          {/* 5 Essentials: pristine transparent cutouts, differentiated natural heights, grayscale to color on hover */}
          <div className="grid grid-cols-5 gap-2 sm:gap-4 items-end mt-4 sm:mt-6 pt-1">
            {essentials.map((item, idx) => (
              <Link key={idx} to={item.link} className="group flex flex-col items-center text-center">
                <div className="w-full h-32 sm:h-38 md:h-44 flex items-end justify-center mb-2.5 bg-transparent">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className={`${item.imgHeight} w-auto max-w-full object-contain filter grayscale hover:grayscale-0 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500`} 
                  />
                </div>
                <span className="text-xs sm:text-[13px] font-sans text-neutral-900 dark:text-neutral-100 font-medium tracking-tight group-hover:text-black dark:group-hover:text-white transition-colors">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Right: Bundle & Save with White Background & Black 20% Badge */}
        <div className="lg:col-span-6 bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden fade-up">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-sans font-bold tracking-[0.2em] text-neutral-900 dark:text-neutral-100 uppercase">
              BUNDLE & SAVE
            </h3>
            <Link to="/shop?filter=bundle" className="text-[11px] font-sans font-medium tracking-widest text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white uppercase flex items-center gap-1.5 transition-colors">
              <span>VIEW BUNDLES</span>
              <span className="text-xs">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mt-2 sm:mt-4">
            {/* Text & Black Button */}
            <div className="sm:col-span-6 flex flex-col justify-center">
              <h4 className="text-xl sm:text-2xl font-serif text-neutral-900 dark:text-neutral-100 leading-snug tracking-tight mb-6">
                Curated pieces.<br />Better value.<br />Less impact.
              </h4>
              <div>
                <Link 
                  to="/shop?filter=bundle" 
                  className="inline-flex items-center gap-2.5 bg-black hover:bg-neutral-800 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-[6px] text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-colors shadow-sm"
                >
                  <span>SHOP BUNDLES</span>
                  <span className="text-xs font-light">→</span>
                </Link>
              </div>
            </div>

            {/* Bundle Pack Image with Exact Black 'SAVE 20%' Circular Badge */}
            <div className="sm:col-span-6 relative flex items-center justify-center sm:justify-end">
              <div className="relative w-full max-w-[280px] group">
                <img 
                  src="/images/wardrobe/color-bundle.png" 
                  alt="Bundle pieces" 
                  className="w-full h-auto object-contain filter grayscale hover:grayscale-0 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                />
                {/* Circular Black SAVE 20% Badge matching screenshot */}
                <div className="absolute right-0 bottom-4 sm:bottom-6 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/95 text-white flex flex-col items-center justify-center shadow-md select-none border border-neutral-700">
                  <span className="text-[8px] sm:text-[9px] font-serif tracking-[0.18em] uppercase leading-none mb-0.5 text-neutral-300">SAVE</span>
                  <span className="text-sm sm:text-base font-serif font-normal leading-none">20%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
