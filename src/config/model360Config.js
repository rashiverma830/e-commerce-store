/**
 * 360° Model & Product Viewer Configuration and Outfit Sequences
 * 
 * Centralized configuration allowing reuse across:
 * - Create Model page
 * - Style Studio page
 * - Product Details page
 * - Cart / Fitting Room
 */

// Default Configuration for the 360° Frame-Sequence Viewer
export const viewerConfig = {
  totalFrames: 8, // Configurable sequence frame count (8, 16, 24, 36, etc.)
  dragSensitivity: 14, // Refined sensitivity for butter-smooth dragging
  preloadImages: true, // Progressively buffer sequence frames
  loop: true, // Infinite 360° loop (last frame wraps to first frame)
  autoPlaySpeed: 140 // Frame tick interval during autoplay
};

// Available Clothing / Product Outfits for 360 Turnaround Fitting
export const clothingOptions = [
  {
    id: 'athletic-grey-set',
    name: 'Grey Activewear Set',
    category: 'Athletic Twin',
    thumbnail: '/images/female-grey-0.png?v=5',
    getFrames: (gender = 'female', bodyType = 'regular') => {
      const typeSuffix = (bodyType && bodyType !== 'regular') ? `-${bodyType}` : '';
      if (gender === 'male') {
        return [
          `/images/male-grey${typeSuffix}-0.png`,
          `/images/male-grey${typeSuffix}-45.png`,
          `/images/male-grey${typeSuffix}-90.png`,
          `/images/male-grey${typeSuffix}-135.png`,
          `/images/male-grey${typeSuffix}-180.png`,
          `/images/male-grey${typeSuffix}-225.png`,
          `/images/male-grey${typeSuffix}-270.png`,
          `/images/male-grey${typeSuffix}-315.png`
        ];
      }
      return [
        `/images/female-grey${typeSuffix}-0.png`,
        `/images/female-grey${typeSuffix}-45.png`,
        `/images/female-grey${typeSuffix}-90.png`,
        `/images/female-grey${typeSuffix}-135.png`,
        `/images/female-grey${typeSuffix}-180.png`,
        `/images/female-grey${typeSuffix}-225.png`,
        `/images/female-grey${typeSuffix}-270.png`,
        `/images/female-grey${typeSuffix}-315.png`
      ];
    }
  },
  {
    id: 'streetwear-look',
    name: 'Oversized Tee & Denim',
    category: 'Streetwear',
    thumbnail: '/images/look-360-0.png',
    getFrames: () => [
      '/images/look-360-0.png',
      '/images/look-360-45.png',
      '/images/look-360-90.png',
      '/images/look-360-135.png',
      '/images/look-360-180.png',
      '/images/look-360-225.png',
      '/images/look-360-270.png',
      '/images/look-360-315.png'
    ]
  },
  {
    id: 'base-twin',
    name: 'Atelier Undergarments',
    category: 'Twin Base',
    thumbnail: '/images/female-turn-0.png',
    getFrames: (gender = 'female', bodyType = 'regular') => {
      const typeSuffix = (bodyType && bodyType !== 'regular') ? `-${bodyType}` : '';
      if (gender === 'male') {
        return [
          `/images/male-turn${typeSuffix}-0.png`,
          `/images/male-turn${typeSuffix}-45.png`,
          `/images/male-turn${typeSuffix}-90.png`,
          `/images/male-turn${typeSuffix}-135.png`,
          `/images/male-turn${typeSuffix}-180.png`,
          `/images/male-turn${typeSuffix}-225.png`,
          `/images/male-turn${typeSuffix}-270.png`,
          `/images/male-turn${typeSuffix}-315.png`
        ];
      }
      return [
        `/images/female-turn${typeSuffix}-0.png`,
        `/images/female-turn${typeSuffix}-45.png`,
        `/images/female-turn${typeSuffix}-90.png`,
        `/images/female-turn${typeSuffix}-135.png`,
        `/images/female-turn${typeSuffix}-180.png`,
        `/images/female-turn${typeSuffix}-225.png`,
        `/images/female-turn${typeSuffix}-270.png`,
        `/images/female-turn${typeSuffix}-315.png`
      ];
    }
  },
  {
    id: 'studio-atelier',
    name: 'Studio Monolith',
    category: 'Editorial Edit',
    thumbnail: '/images/look-360-trans-0.png',
    getFrames: () => [
      '/images/look-360-trans-0.png',
      '/images/look-360-trans-45.png',
      '/images/look-360-trans-90.png',
      '/images/look-360-trans-135.png',
      '/images/look-360-trans-180.png',
      '/images/look-360-trans-225.png',
      '/images/look-360-trans-270.png',
      '/images/look-360-trans-315.png'
    ]
  },
  {
    id: 'tailored-silhouette',
    name: 'Runway Silhouette',
    category: 'Outerwear',
    thumbnail: '/images/3d-female-regular.png?v=4',
    // Demonstration of graceful fallback for single frame or upcoming 36-frame items
    getFrames: (gender = 'female', bodyType = 'regular') => [
      gender === 'male' ? `/images/3d-male-${bodyType}.png?v=4` : `/images/3d-female-${bodyType}.png?v=4`
    ]
  }
];

// Individual Tops for Step-by-Step 360° Model Dressing
export const topGarmentOptions = [
  {
    id: 'top-linen-sand',
    name: 'Relaxed Linen Shirt',
    category: 'Shirts',
    color: 'Sand Beige',
    price: 290,
    image: '/images/wardrobe/color-shirt.png',
    filter: 'none',
    fitScale: { w: 1.0, h: 1.0 }
  },
  {
    id: 'top-tee-sky',
    name: 'Classic Sky Tee',
    category: 'T-Shirts',
    color: 'Powder Blue',
    price: 160,
    image: '/images/wardrobe/color-tshirt.png',
    filter: 'none',
    fitScale: { w: 0.96, h: 0.92 }
  },
  {
    id: 'top-knit-camel',
    name: 'Cashmere Crew Knit',
    category: 'Knitwear',
    color: 'Warm Camel',
    price: 540,
    image: '/images/wardrobe/color-knit.png',
    filter: 'none',
    fitScale: { w: 1.0, h: 1.0 }
  },
  {
    id: 'top-overshirt-charcoal',
    name: 'Utility Overshirt',
    category: 'Outerwear',
    color: 'Charcoal Grey',
    price: 680,
    image: '/images/wardrobe/nobg-outerwear.png',
    filter: 'none',
    fitScale: { w: 1.04, h: 1.04 }
  },
  {
    id: 'top-shirt-onyx',
    name: 'Onyx Tailored Shirt',
    category: 'Shirts',
    color: 'Onyx Black',
    price: 320,
    image: '/images/wardrobe/color-shirt.png',
    filter: 'grayscale(100%) brightness(0.32) contrast(1.25)',
    fitScale: { w: 1.0, h: 1.0 }
  },
  {
    id: 'top-shirt-ivory',
    name: 'Ivory Silk Shirt',
    category: 'Shirts',
    color: 'Ivory White',
    price: 340,
    image: '/images/wardrobe/color-shirt.png',
    filter: 'saturate(0.15) brightness(1.25) contrast(0.95)',
    fitScale: { w: 1.0, h: 1.0 }
  }
];

// Individual Jeans & Bottoms for Step-by-Step 360° Model Dressing
export const jeansGarmentOptions = [
  {
    id: 'jeans-indigo',
    name: 'Indigo Denim Jeans',
    category: 'Jeans',
    color: 'Raw Indigo',
    price: 380,
    image: '/images/wardrobe/color-trouser.png',
    filter: 'sepia(0.55) hue-rotate(182deg) saturate(2.1) brightness(0.68) contrast(1.12)'
  },
  {
    id: 'jeans-onyx',
    name: 'Onyx Black Jeans',
    category: 'Jeans',
    color: 'Washed Black',
    price: 390,
    image: '/images/wardrobe/color-trouser.png',
    filter: 'grayscale(100%) brightness(0.34) contrast(1.22)'
  },
  {
    id: 'jeans-sand',
    name: 'Sand Tailored Trouser',
    category: 'Trousers',
    color: 'Warm Sand',
    price: 420,
    image: '/images/wardrobe/color-trouser.png',
    filter: 'none'
  },
  {
    id: 'jeans-slate',
    name: 'Slate Denim Jeans',
    category: 'Jeans',
    color: 'Slate Grey',
    price: 360,
    image: '/images/wardrobe/color-trouser.png',
    filter: 'grayscale(85%) brightness(0.68) contrast(1.1)'
  }
];

export default {
  viewerConfig,
  clothingOptions,
  topGarmentOptions,
  jeansGarmentOptions
};
