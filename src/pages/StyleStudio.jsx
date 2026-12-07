import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Shirt, 
  Layers, 
  Footprints, 
  ShoppingBag, 
  Play, 
  RotateCcw, 
  Copy, 
  Check, 
  SlidersHorizontal, 
  Plus, 
  Trash2, 
  Maximize2,
  ChevronRight,
  ArrowRight,
  RefreshCw,
  RotateCw,
  Wand2
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { products as shopProducts } from '../data/products';
import { toast } from 'sonner';

const SHOP_CATEGORIES = [
  'All Pieces',
  'Outerwear',
  'Dresses',
  'Knitwear',
  'Bottoms',
  'Accessories',
  'Shoes',
  'Bags',
  'Handwatches'
];

const SHOP_CATEGORY_TO_SLOT = {
  Outerwear: 'tops',
  Dresses: 'tops',
  Knitwear: 'tops',
  Bottoms: 'bottoms',
  Shoes: 'shoes',
  Accessories: 'accessories',
  Bags: 'accessories',
  Handwatches: 'accessories'
};

// Sample wardrobe catalog items for quick trial
const defaultWardrobe = [
  // Tops
  {
    id: 'top-linen',
    category: 'tops',
    shopCategory: 'Outerwear',
    name: 'Relaxed Linen Shirt',
    color: 'Sand Beige',
    price: 290,
    image: '/images/wardrobe/color-shirt.png',
    tag: 'Shirts'
  },
  {
    id: 'top-blazer',
    category: 'tops',
    shopCategory: 'Outerwear',
    name: 'Single-Breasted Blazer',
    color: 'Light Grey',
    price: 650,
    image: '/images/wardrobe/color-blazer.png',
    tag: 'Blazer'
  },
  {
    id: 'top-1',
    category: 'tops',
    shopCategory: 'Outerwear',
    name: 'Oversized Silk Blazer',
    color: 'Ivory Beige',
    price: 890,
    image: '/outwear1.jpg',
    tag: 'Outerwear'
  },
  {
    id: 'top-2',
    category: 'tops',
    shopCategory: 'Outerwear',
    name: 'Rose Wool Crop Jacket',
    color: 'Rose Magenta',
    price: 680,
    image: '/images/services/models%20pic/model1.jpg',
    tag: 'Tops'
  },
  {
    id: 'top-3',
    category: 'tops',
    shopCategory: 'Knitwear',
    name: 'Minimalist Cashmere Knit',
    color: 'Warm Taupe',
    price: 540,
    image: '/knit3.jpg',
    tag: 'Knitwear'
  },
  {
    id: 'top-4',
    category: 'tops',
    shopCategory: 'Outerwear',
    name: 'Zara Silk Tailored Shirt',
    color: 'Pure White',
    price: 320,
    image: '/images/zara-clean.jpg',
    tag: 'Shirts'
  },

  // Bottoms
  {
    id: 'bot-trouser',
    category: 'bottoms',
    shopCategory: 'Bottoms',
    name: 'Tailored Trouser',
    color: 'Slate Grey',
    price: 420,
    image: '/images/wardrobe/color-trouser.png',
    tag: 'Pants'
  },
  {
    id: 'bot-1',
    category: 'bottoms',
    shopCategory: 'Bottoms',
    name: 'Wide-Leg High-Rise Trousers',
    color: 'Rose Magenta',
    price: 490,
    image: '/mannequin2.jpg',
    tag: 'Pants'
  },
  {
    id: 'bot-2',
    category: 'bottoms',
    shopCategory: 'Bottoms',
    name: 'Pleated Parisian Midi Skirt',
    color: 'Onyx Black',
    price: 620,
    image: '/mannequin4.jpg',
    tag: 'Skirts'
  },
  {
    id: 'bot-3',
    category: 'bottoms',
    shopCategory: 'Bottoms',
    name: 'Structured Straight-Leg Jeans',
    color: 'Raw Denim Indigo',
    price: 380,
    image: '/images/services/models%20pic/model4.jpg',
    tag: 'Jeans'
  },

  // Shoes
  {
    id: 'shoe-1',
    category: 'shoes',
    shopCategory: 'Shoes',
    name: 'Sculpted Stiletto Heels',
    color: 'Midnight Black',
    price: 750,
    image: '/shoe6.jpg',
    tag: 'Heels'
  },
  {
    id: 'shoe-2',
    category: 'shoes',
    shopCategory: 'Shoes',
    name: 'Minimalist Leather Loafers',
    color: 'Caramel Brown',
    price: 620,
    image: '/images/services/models%20pic/model2.jpg',
    tag: 'Flats'
  },

  // Accessories
  {
    id: 'acc-1',
    category: 'accessories',
    shopCategory: 'Bags',
    name: 'Prada Sculptural Leather Handbag',
    color: 'Champagne Gold',
    price: 1850,
    image: '/images/brands/hd/card-prada.jpg',
    tag: 'Bags'
  },
  {
    id: 'acc-2',
    category: 'accessories',
    shopCategory: 'Accessories',
    name: 'Gold Cascade Drop Earrings',
    color: '18k Gold',
    price: 420,
    image: '/trendy-jewelry.jpg',
    tag: 'Jewelry'
  }
];

const studioCatalog = [
  ...defaultWardrobe,
  ...shopProducts.map((p) => ({
    id: `shop-${p._id}`,
    category: SHOP_CATEGORY_TO_SLOT[p.category] || 'tops',
    shopCategory: p.category,
    name: p.name,
    color: p.materials ? p.materials.replace(/\.$/, '') : p.category,
    price: p.price,
    image: p.img1 || p.images?.[0] || '',
    tag: p.category
  }))
];

const virtualModels = [
  { id: 'm1', name: 'Sofia', image: '/images/services/models%20pic/model1.jpg', vibe: 'High-Fashion Editorial' },
  { id: 'm-linen', name: 'Clara', image: '/images/wardrobe/color-complete-model.webp', vibe: 'Tailored Capsule Look' },
  { id: 'm2', name: 'Elena', image: '/images/services/models%20pic/model2.jpg', vibe: 'Minimalist Parisian' },
  { id: 'm3', name: 'Anya', image: '/images/services/models%20pic/model4.jpg', vibe: 'Modern Contemporary' },
  { id: 'm4', name: 'Maya', image: '/images/services/models%20pic/model5.jpg', vibe: 'Avant-Garde Atelier' }
];

// Curated formula looks (e.g. One Wardrobe. Endless Outfits.)
const curatedLooks = [
  {
    id: 'linen-tailored-suit',
    tag: 'MIX. MATCH. STYLE.',
    title: 'One Wardrobe.\nEndless Outfits.',
    subtitle: 'Build your look with timeless pieces from our newest collection.',
    shirt: {
      id: 'top-linen',
      name: 'Linen Shirt',
      category: 'tops',
      color: 'Sand Beige',
      price: 290,
      image: '/images/wardrobe/color-shirt.png',
      tag: 'Shirts'
    },
    trouser: {
      id: 'bot-trouser',
      name: 'Tailored Trouser',
      category: 'bottoms',
      color: 'Slate Grey',
      price: 420,
      image: '/images/wardrobe/color-trouser.png',
      tag: 'Pants'
    },
    blazer: {
      id: 'top-blazer',
      name: 'Blazer',
      category: 'tops',
      color: 'Light Grey',
      price: 650,
      image: '/images/wardrobe/color-blazer.png',
      tag: 'Blazer'
    },
    complete: {
      name: 'Complete Look',
      image: '/images/wardrobe/color-complete-model.webp',
      modelId: 'm-linen'
    }
  }
];

const trialVideos = [
  {
    id: 'v1',
    title: 'Runway Transformation Walk',
    url: '/video%20home/Change_video_dress_color_theme_20261006161828.mp4',
    badge: 'Live Motion'
  },
  {
    id: 'v2',
    title: 'Editorial 360° Fabric Turn',
    url: '/video%20home/Fashion_outfit_transformation_video_20261006161828.mp4',
    badge: 'Color Shift'
  },
  {
    id: 'v3',
    title: 'Studio Haute Couture Walk',
    url: '/video%20home/Model_changing_outfit_colors_20261006161829.mp4',
    badge: 'Atelier Light'
  },
  {
    id: 'v4',
    title: 'Couture Elegance Fit',
    url: '/video%20home/Nude_color_dress_needed_20261006161829.mp4',
    badge: 'Natural Drape'
  }
];

export function StyleStudio() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All Pieces');
  const [selectedModel, setSelectedModel] = useState(virtualModels[0]);
  const [selectedLookIndex, setSelectedLookIndex] = useState(0);
  const modelStageRef = useRef(null);
  const currentLook = curatedLooks[selectedLookIndex] || curatedLooks[0];
  
  // Equipped slots on the virtual model
  const [equipped, setEquipped] = useState({
    tops: defaultWardrobe.find(i => i.id === 'top-2') || defaultWardrobe[0],
    bottoms: defaultWardrobe.find(i => i.id === 'bot-1') || defaultWardrobe[6],
    shoes: defaultWardrobe.find(i => i.id === 'shoe-1') || defaultWardrobe[10],
    accessories: defaultWardrobe.find(i => i.id === 'acc-1') || defaultWardrobe[12]
  });

  // Fit complete curated look onto model
  const handleFitCuratedLook = (look) => {
    setEquipped({
      tops: look.blazer,
      bottoms: look.trouser,
      shoes: defaultWardrobe.find(i => i.category === 'shoes') || defaultWardrobe[7],
      accessories: defaultWardrobe.find(i => i.category === 'accessories') || defaultWardrobe[9]
    });
    
    if (look.complete.modelId) {
      const targetModel = virtualModels.find(m => m.id === look.complete.modelId);
      if (targetModel) setSelectedModel(targetModel);
    }

    if (modelStageRef.current) {
      modelStageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    toast.success(`Complete Look (${look.shirt.name} + ${look.trouser.name} + ${look.blazer.name}) fitted on Model!`);
  };

  // Add entire curated look bundle to cart
  const handleShopCuratedLook = (look) => {
    addToCart({
      id: look.shirt.id,
      _id: look.shirt.id,
      name: look.shirt.name,
      price: look.shirt.price,
      image: look.shirt.image,
      category: look.shirt.tag
    });
    addToCart({
      id: look.trouser.id,
      _id: look.trouser.id,
      name: look.trouser.name,
      price: look.trouser.price,
      image: look.trouser.image,
      category: look.trouser.tag
    });
    addToCart({
      id: look.blazer.id,
      _id: look.blazer.id,
      name: look.blazer.name,
      price: look.blazer.price,
      image: look.blazer.image,
      category: look.blazer.tag
    });
    toast.success(`Curated Look (${look.shirt.name}, ${look.trouser.name}, ${look.blazer.name}) added to Shopping Bag!`);
  };

  // AI Generation State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generationStep, setGenerationStep] = useState('');
  const [generatedVideo, setGeneratedVideo] = useState(trialVideos[0]);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [videoKey, setVideoKey] = useState(0);

  // Dynamic Prompt generation based on equipped outfit
  const generatedPrompt = `Ultra-photorealistic 8K cinematic fashion film of virtual model ${selectedModel.name} wearing ${equipped.tops ? equipped.tops.name : 'minimalist top'} in ${equipped.tops?.color || 'neutral tones'}, paired with ${equipped.bottoms ? equipped.bottoms.name : 'tailored bottoms'} (${equipped.bottoms?.color || ''}) and ${equipped.shoes ? equipped.shoes.name : 'designer footwear'}. High-end architectural studio in Paris, volumetric soft golden hour lighting, cinematic 35mm Arri Alexa LF look, natural cloth physics and realistic garment drape, 60fps slow motion, editorial fashion runway aesthetic.`;

  // Handle Equipping item to slot
  const handleEquip = (item) => {
    setEquipped((prev) => ({
      ...prev,
      [item.category]: prev[item.category]?.id === item.id ? null : item
    }));
    toast.success(`${item.name} fitted on Model ${selectedModel.name}!`);
  };

  // Unequip slot
  const handleUnequip = (category) => {
    setEquipped((prev) => ({ ...prev, [category]: null }));
  };

  // Trigger AI Video Generation Simulation
  const handleGenerateAiVideo = () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    const steps = [
      { progress: 20, text: 'Analyzing garment geometry & silhouette...' },
      { progress: 45, text: `Mapping textures onto Model ${selectedModel.name}...` },
      { progress: 70, text: 'Simulating fabric physics & natural wrinkles...' },
      { progress: 90, text: 'Synthesizing 4K cinematic raytraced runway lighting...' },
      { progress: 100, text: 'AI Video Transformation Complete!' }
    ];

    let currentStepIndex = 0;
    const interval = setInterval(() => {
      if (currentStepIndex < steps.length) {
        setGenerationProgress(steps[currentStepIndex].progress);
        setGenerationStep(steps[currentStepIndex].text);
        currentStepIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsGenerating(false);
          // Pick appropriate video based on top color/category
          const nextVid = equipped.tops?.color?.includes('Rose') 
            ? trialVideos[0] 
            : equipped.tops?.color?.includes('Ivory') 
              ? trialVideos[3] 
              : trialVideos[1];
          setGeneratedVideo(nextVid);
          setVideoKey(prev => prev + 1);
          toast.success('AI Runway Film Generated Successfully!');
        }, 600);
      }
    }, 700);
  };

  // Copy AI Prompt
  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopiedPrompt(true);
    toast.success('AI Video Prompt copied to clipboard!');
    setTimeout(() => setCopiedPrompt(false), 2500);
  };

  // Add Entire Look to Cart
  const handleAddLookToCart = () => {
    const itemsToAdd = Object.values(equipped).filter(Boolean);
    if (itemsToAdd.length === 0) {
      toast.error('Please fit at least one piece onto the model first!');
      return;
    }

    itemsToAdd.forEach(item => {
      addToCart({
        id: item.id,
        _id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.tag
      });
    });
    toast.success(`Full styled look (${itemsToAdd.length} pieces) added to your Shopping Bag!`);
  };

  // Filter catalog
  const filteredCatalog = studioCatalog.filter(item =>
    activeCategory === 'All Pieces' ? true : item.shopCategory === activeCategory
  );

  const totalOutfitPrice = Object.values(equipped)
    .filter(Boolean)
    .reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-[#FBFBFA] dark:bg-[#090909] text-neutral-900 dark:text-neutral-100 pt-24 pb-28">
      
      {/* 1. Header Section */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-neutral-200/80 dark:border-neutral-800">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 shadow-sm">
                <Sparkles size={12} />
                VIRTUAL TRIAL STUDIO
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-neutral-400 uppercase">
                VIRTUAL FITTING & VIDEO AI
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-none text-neutral-950 dark:text-white">
              Trial Style Studio
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xl font-light leading-relaxed">
              Dress virtual mannequins in real-time with luxury apparel, test tailored outfits, and generate AI-driven photorealistic runway videos in motion.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={handleAddLookToCart}
              className="flex items-center gap-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-lg hover:opacity-90 active:scale-95 transition-all"
            >
              <ShoppingBag size={15} />
              <span>Add Styled Look (${totalOutfitPrice})</span>
            </button>
            <Link 
              to="/shop" 
              className="px-5 py-3.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              Browse Shop
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Interactive Capsule Formula Banner: One Wardrobe. Endless Outfits. */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12 mb-10">
        <div className="bg-[#F2F2F2] dark:bg-[#161616] rounded-2xl md:rounded-[32px] py-7 sm:py-9 px-6 sm:px-9 lg:px-12 border border-neutral-200/70 dark:border-neutral-800 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column: Heading & CTAs */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.25em] text-neutral-500 dark:text-neutral-400 uppercase">
                {currentLook.tag}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-normal text-neutral-950 dark:text-white tracking-tight leading-[1.08] mt-2 mb-2.5 whitespace-pre-line">
                {currentLook.title}
              </h2>
              
              <p className="text-xs sm:text-[13px] font-sans text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6 max-w-sm">
                {currentLook.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button 
                  onClick={() => handleShopCuratedLook(currentLook)}
                  className="inline-flex items-center gap-2.5 bg-black hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-white px-6 py-3 rounded-[6px] text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer active:scale-95"
                >
                  <span>SHOP THE LOOK</span>
                  <span className="text-xs font-light">→</span>
                </button>

                <button 
                  onClick={() => handleFitCuratedLook(currentLook)}
                  className="inline-flex items-center gap-2 bg-white dark:bg-[#202020] border border-neutral-300 dark:border-neutral-700 hover:border-black dark:hover:border-white text-neutral-900 dark:text-white px-5 py-3 rounded-[6px] text-[11px] font-sans font-medium tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer shadow-xs active:scale-95 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  <Sparkles size={13} className="text-neutral-700 dark:text-neutral-300" />
                  <span>Fit Look On Model</span>
                </button>
              </div>
            </div>

            {/* Right Column: 4 Clean White Equation Cards */}
            <div className="lg:col-span-8 min-w-0 overflow-x-auto py-2 px-1 no-scrollbar">
              <div className="flex items-center gap-2 sm:gap-3 xl:gap-4 w-fit mx-auto lg:ml-auto lg:mr-0">
              
              {/* Card 1: Linen Shirt */}
              <div 
                onClick={() => handleEquip(currentLook.shirt)}
                className={`group flex-shrink-0 w-[115px] sm:w-[130px] xl:w-[148px] bg-white dark:bg-[#202020] rounded-[18px] sm:rounded-[22px] p-2.5 sm:p-3 pb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center cursor-pointer border relative ${
                  equipped.tops?.id === currentLook.shirt.id
                    ? 'border-neutral-950 dark:border-white ring-1 ring-neutral-950 dark:ring-white'
                    : 'border-neutral-200/60 dark:border-neutral-800/80'
                }`}
                title="Click to fit Shirt on Model"
              >
                {equipped.tops?.id === currentLook.shirt.id && (
                  <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-black flex items-center justify-center text-[9px]">
                    ✓
                  </span>
                )}
                <div className="w-full aspect-[4/5] rounded-[12px] overflow-hidden flex items-center justify-center bg-transparent p-1">
                  <img 
                    src={currentLook.shirt.image} 
                    alt={currentLook.shirt.name} 
                    className="w-full h-full object-contain group-hover:scale-108 transition-all duration-500" 
                  />
                </div>
                <span className="text-xs sm:text-[13px] font-sans font-medium text-neutral-900 dark:text-neutral-100 mt-2 sm:mt-2.5 whitespace-nowrap">
                  {currentLook.shirt.name}
                </span>
              </div>

              {/* + Operator */}
              <span className="text-neutral-400 dark:text-neutral-500 font-light text-xl sm:text-2xl select-none px-0.5">
                +
              </span>

              {/* Card 2: Tailored Trouser */}
              <div 
                onClick={() => handleEquip(currentLook.trouser)}
                className={`group flex-shrink-0 w-[115px] sm:w-[130px] xl:w-[148px] bg-white dark:bg-[#202020] rounded-[18px] sm:rounded-[22px] p-2.5 sm:p-3 pb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center cursor-pointer border relative ${
                  equipped.bottoms?.id === currentLook.trouser.id
                    ? 'border-neutral-950 dark:border-white ring-1 ring-neutral-950 dark:ring-white'
                    : 'border-neutral-200/60 dark:border-neutral-800/80'
                }`}
                title="Click to fit Trouser on Model"
              >
                {equipped.bottoms?.id === currentLook.trouser.id && (
                  <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-black flex items-center justify-center text-[9px]">
                    ✓
                  </span>
                )}
                <div className="w-full aspect-[4/5] rounded-[12px] overflow-hidden flex items-center justify-center bg-transparent p-1">
                  <img 
                    src={currentLook.trouser.image} 
                    alt={currentLook.trouser.name} 
                    className="w-full h-full object-contain group-hover:scale-108 transition-all duration-500" 
                  />
                </div>
                <span className="text-xs sm:text-[13px] font-sans font-medium text-neutral-900 dark:text-neutral-100 mt-2 sm:mt-2.5 whitespace-nowrap">
                  {currentLook.trouser.name}
                </span>
              </div>

              {/* + Operator */}
              <span className="text-neutral-400 dark:text-neutral-500 font-light text-xl sm:text-2xl select-none px-0.5">
                +
              </span>

              {/* Card 3: Blazer */}
              <div 
                onClick={() => handleEquip(currentLook.blazer)}
                className={`group flex-shrink-0 w-[115px] sm:w-[130px] xl:w-[148px] bg-white dark:bg-[#202020] rounded-[18px] sm:rounded-[22px] p-2.5 sm:p-3 pb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center cursor-pointer border relative ${
                  equipped.tops?.id === currentLook.blazer.id
                    ? 'border-neutral-950 dark:border-white ring-1 ring-neutral-950 dark:ring-white'
                    : 'border-neutral-200/60 dark:border-neutral-800/80'
                }`}
                title="Click to fit Blazer on Model"
              >
                {equipped.tops?.id === currentLook.blazer.id && (
                  <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-black flex items-center justify-center text-[9px]">
                    ✓
                  </span>
                )}
                <div className="w-full aspect-[4/5] rounded-[12px] overflow-hidden flex items-center justify-center bg-transparent p-1">
                  <img 
                    src={currentLook.blazer.image} 
                    alt={currentLook.blazer.name} 
                    className="w-full h-full object-contain group-hover:scale-108 transition-all duration-500" 
                  />
                </div>
                <span className="text-xs sm:text-[13px] font-sans font-medium text-neutral-900 dark:text-neutral-100 mt-2 sm:mt-2.5 whitespace-nowrap">
                  {currentLook.blazer.name}
                </span>
              </div>

              {/* = Operator */}
              <span className="text-neutral-400 dark:text-neutral-500 font-light text-xl sm:text-2xl select-none px-0.5">
                =
              </span>

              {/* Card 4: Complete Look */}
              <div 
                onClick={() => handleFitCuratedLook(currentLook)}
                className="group flex-shrink-0 w-[125px] sm:w-[140px] xl:w-[165px] bg-white dark:bg-[#202020] rounded-[18px] sm:rounded-[22px] p-2.5 sm:p-3 pb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center cursor-pointer border border-neutral-200/60 dark:border-neutral-800/80 relative ring-1 ring-neutral-950/5"
                title="Click to fit complete look on Model in Studio"
              >
                <div className="w-full aspect-[3/4] rounded-[12px] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <img 
                    src={currentLook.complete.image} 
                    alt="Complete Look" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
                  />
                </div>
                <span className="text-xs sm:text-[13px] font-sans font-medium text-neutral-900 dark:text-neutral-100 mt-2 sm:mt-2.5 whitespace-nowrap">
                  Complete Look
                </span>
              </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. Main 3-Column Studio Grid */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* COLUMN 1: WARDROBE CLOSET (5 cols) */}
          <div className="lg:col-span-4 bg-white dark:bg-[#121212] rounded-3xl p-6 border border-neutral-200/90 dark:border-neutral-800 shadow-[0_10px_30px_rgba(0,0,0,0.04)] flex flex-col h-[780px]">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-4">
              <div className="flex items-center gap-2">
                <Layers size={16} className="text-neutral-900 dark:text-neutral-100" />
                <h3 className="font-serif text-lg font-bold">Closet & Apparel</h3>
              </div>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-neutral-400">
                {filteredCatalog.length} Pieces
              </span>
            </div>

            {/* Category Filter Pills (All Shop Categories) */}
            <div
              role="group"
              aria-label="Filter closet pieces by category"
              className="flex items-center gap-1.5 pb-4 overflow-x-auto no-scrollbar mb-2 scroll-smooth"
            >
              {SHOP_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={(e) => {
                      setActiveCategory(category);
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'nearest'
                      });
                    }}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-neutral-900 dark:bg-white text-white dark:text-black border-neutral-900 dark:border-white shadow-sm'
                        : 'bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400 border-transparent hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Catalog Grid */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-3.5 divide-y divide-neutral-100 dark:divide-neutral-800/60">
              {filteredCatalog.map(item => {
                const isEquipped = equipped[item.category]?.id === item.id;
                return (
                  <div 
                    key={item.id} 
                    className={`pt-3.5 first:pt-0 flex items-center justify-between gap-3.5 p-2 rounded-2xl transition-all ${
                      isEquipped 
                        ? 'bg-neutral-100 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700' 
                        : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/40 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-20 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0 border border-black/5 dark:border-white/5 relative group">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 right-1 text-[8px] bg-black/60 backdrop-blur-sm text-white px-1 py-0.5 rounded uppercase font-bold">
                          {item.tag}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-serif text-sm font-semibold truncate leading-tight">{item.name}</h4>
                        <p className="text-[11px] text-neutral-400 mt-0.5">{item.color}</p>
                        <span className="text-xs font-sans font-bold text-neutral-900 dark:text-neutral-100 mt-1 block">
                          ${item.price}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleEquip(item)}
                      className={`px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all shrink-0 flex items-center gap-1.5 ${
                        isEquipped 
                          ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 shadow-sm' 
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-black'
                      }`}
                    >
                      {isEquipped ? (
                        <>
                          <Check size={12} strokeWidth={2.5} />
                          <span>Fitted</span>
                        </>
                      ) : (
                        <>
                          <Plus size={12} strokeWidth={2.5} />
                          <span>Fit Model</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Quick Helper Note */}
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400">
              <span>Tip: Click "Fit Model" to dress mannequin</span>
              <Link to="/shop" className="text-neutral-900 dark:text-neutral-100 font-bold hover:underline">More in Shop →</Link>
            </div>
          </div>

          {/* COLUMN 2: VIRTUAL MODEL FITTING STAGE (4 cols) */}
          <div ref={modelStageRef} className="lg:col-span-4 bg-white dark:bg-[#121212] rounded-3xl p-6 border border-neutral-200/90 dark:border-neutral-800 shadow-[0_10px_30px_rgba(0,0,0,0.04)] flex flex-col h-[780px]">
            {/* Model Selector Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold">Virtual Model</h3>
                <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium tracking-[0.2em] uppercase block">
                  {selectedModel.vibe}
                </span>
              </div>
              
              {/* Model Avatar Picker */}
              <div className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-800/80 p-1 rounded-full">
                {virtualModels.map(m => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setSelectedModel(m);
                      toast.info(`Switched to Model ${m.name}`);
                    }}
                    className={`w-7 h-7 rounded-full overflow-hidden transition-all ${
                      selectedModel.id === m.id 
                        ? 'ring-2 ring-neutral-950 dark:ring-white scale-110 shadow-sm' 
                        : 'opacity-60 hover:opacity-100'
                    }`}
                    title={m.name}
                  >
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Central Model Stage Display */}
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/70 dark:border-neutral-800 flex items-center justify-center group">
              <img 
                src={selectedModel.image} 
                alt={selectedModel.name} 
                className="w-full h-full object-cover object-top select-none transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none"></div>

              {/* Top Tag: Model Name */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <span className="bg-black/60 backdrop-blur-md border border-white/20 text-white text-[9.5px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full">
                  MODEL: {selectedModel.name.toUpperCase()}
                </span>
              </div>

              {/* Center Overlay if Generating AI */}
              {isGenerating && (
                <div className="absolute inset-0 bg-black/85 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 text-center animate-in fade-in">
                  <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping"></div>
                    <div className="w-12 h-12 rounded-full border-2 border-t-white border-r-white/50 border-b-transparent border-l-transparent animate-spin"></div>
                    <Wand2 size={20} className="text-white" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-200 mb-2">
                    RENDERING RUNWAY VIDEO
                  </span>
                  <p className="text-sm text-neutral-200 font-light max-w-xs mb-4">
                    {generationStep}
                  </p>
                  <div className="w-48 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-300"
                      style={{ width: `${generationProgress}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 mt-2">
                    {generationProgress}%
                  </span>
                </div>
              )}

              {/* Floating Fitted Garments Badges on Model */}
              <div className="absolute bottom-4 left-4 right-4 z-20 space-y-2">
                <div className="bg-black/60 backdrop-blur-md border border-white/20 rounded-2xl p-3 shadow-xl">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-300 block mb-2">
                    CURRENTLY FITTED LOOK
                  </span>

                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    {/* Top slot */}
                    <div className="flex items-center justify-between bg-white/10 rounded-lg px-2.5 py-1.5 text-white">
                      <span className="truncate max-w-[100px]">{equipped.tops?.name || 'Empty Top'}</span>
                      {equipped.tops && (
                        <button onClick={() => handleUnequip('tops')} className="text-white/60 hover:text-red-400 ml-1">
                          <Trash2 size={10} />
                        </button>
                      )}
                    </div>

                    {/* Bottom slot */}
                    <div className="flex items-center justify-between bg-white/10 rounded-lg px-2.5 py-1.5 text-white">
                      <span className="truncate max-w-[100px]">{equipped.bottoms?.name || 'Empty Bottom'}</span>
                      {equipped.bottoms && (
                        <button onClick={() => handleUnequip('bottoms')} className="text-white/60 hover:text-red-400 ml-1">
                          <Trash2 size={10} />
                        </button>
                      )}
                    </div>

                    {/* Shoes slot */}
                    <div className="flex items-center justify-between bg-white/10 rounded-lg px-2.5 py-1.5 text-white">
                      <span className="truncate max-w-[100px]">{equipped.shoes?.name || 'Empty Shoes'}</span>
                      {equipped.shoes && (
                        <button onClick={() => handleUnequip('shoes')} className="text-white/60 hover:text-red-400 ml-1">
                          <Trash2 size={10} />
                        </button>
                      )}
                    </div>

                    {/* Accessories slot */}
                    <div className="flex items-center justify-between bg-white/10 rounded-lg px-2.5 py-1.5 text-white">
                      <span className="truncate max-w-[100px]">{equipped.accessories?.name || 'Empty Bag'}</span>
                      {equipped.accessories && (
                        <button onClick={() => handleUnequip('accessories')} className="text-white/60 hover:text-red-400 ml-1">
                          <Trash2 size={10} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Primary Action Button: Generate AI Video */}
                <button
                  onClick={handleGenerateAiVideo}
                  disabled={isGenerating}
                  className="w-full py-3.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 font-bold text-xs uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 cursor-pointer border border-neutral-800 dark:border-neutral-200"
                >
                  <Wand2 size={15} />
                  <span>Render AI Runway Video</span>
                </button>
              </div>
            </div>
          </div>

          {/* COLUMN 3: AI VIDEO RUNWAY TRANSFORMATION & PROMPT (4 cols) */}
          <div className="lg:col-span-4 bg-white dark:bg-[#121212] rounded-3xl p-6 border border-neutral-200/90 dark:border-neutral-800 shadow-[0_10px_30px_rgba(0,0,0,0.04)] flex flex-col h-[780px]">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-4">
              <div className="flex items-center gap-2">
                <Play size={16} className="text-neutral-900 dark:text-neutral-100" />
                <h3 className="font-serif text-lg font-bold">AI Runway Film</h3>
              </div>
              <span className="text-[10px] bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold border border-neutral-200/80 dark:border-neutral-700">
                {generatedVideo.badge}
              </span>
            </div>

            {/* Video Player Display */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-inner group">
              <video 
                key={videoKey}
                src={generatedVideo.url} 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover object-center"
              />

              {/* Video Overlay Top Badge */}
              <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5 border border-white/20">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                  <span>{generatedVideo.title}</span>
                </div>
              </div>

              {/* Video Switcher Buttons */}
              <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-center gap-1.5 bg-black/50 backdrop-blur-md p-1.5 rounded-full border border-white/20">
                {trialVideos.map(vid => (
                  <button
                    key={vid.id}
                    onClick={() => {
                      setGeneratedVideo(vid);
                      setVideoKey(prev => prev + 1);
                      toast.info(`Switched to: ${vid.title}`);
                    }}
                    className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all ${
                      generatedVideo.id === vid.id
                        ? 'bg-white text-black shadow-sm'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {vid.badge}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Prompt Section for Runway / Sora / Kling */}
            <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 flex items-center gap-1">
                    <Sparkles size={11} className="text-neutral-700 dark:text-neutral-300" />
                    AI VIDEO GENERATION PROMPT
                  </span>
                  <button
                    onClick={handleCopyPrompt}
                    className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 hover:opacity-70 transition-opacity"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check size={12} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy Prompt</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="bg-neutral-50 dark:bg-neutral-900/80 rounded-xl p-3 border border-neutral-200/60 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 font-mono leading-relaxed line-clamp-4">
                  "{generatedPrompt}"
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-3">
                <span>Compatible with Runway Gen-3, Kling, Sora, Luma</span>
                <span className="text-neutral-900 dark:text-neutral-100 font-bold">100% Ready</span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
export default StyleStudio;
