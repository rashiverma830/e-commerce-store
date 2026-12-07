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

export default {
  viewerConfig,
  clothingOptions
};
