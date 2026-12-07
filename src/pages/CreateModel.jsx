import { useState, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  RotateCcw, 
  Play, 
  Pause, 
  Plus, 
  Check, 
  HelpCircle, 
  ArrowRight, 
  Info, 
  Shirt,
  ShoppingBag,
  X
} from 'lucide-react';
import { toast } from 'sonner';
import { Model360Viewer } from '../components/Model360Viewer';
import { useCart } from '../hooks/useCart';
import {
  viewerConfig,
  clothingOptions,
  topGarmentOptions,
  jeansGarmentOptions
} from '../config/model360Config';


// Body Type Illustrations for Female and Male (Realistic 3D Renders with Natural Skin Tone & Black Hair)
const bodyTypeOptions = {
  female: [
    { id: 'slim', label: 'Slim', img: '/images/3d-female-slim.png?v=4' },
    { id: 'athletic', label: 'Athletic', img: '/images/3d-female-athletic.png?v=4' },
    { id: 'regular', label: 'Regular', img: '/images/3d-female-regular.png?v=4' },
    { id: 'curvy', label: 'Curvy', img: '/images/3d-female-curvy.png?v=4' },
    { id: 'plus', label: 'Plus', img: '/images/3d-female-plus.png?v=4' }
  ],
  male: [
    { id: 'slim', label: 'Slim', img: '/images/3d-male-slim.png?v=4' },
    { id: 'athletic', label: 'Athletic', img: '/images/3d-male-athletic.png?v=4' },
    { id: 'regular', label: 'Regular', img: '/images/3d-male-regular.png?v=4' },
    { id: 'muscular', label: 'Muscular', img: '/images/3d-male-muscular.png?v=4' },
    { id: 'plus', label: 'Plus', img: '/images/3d-male-plus.png?v=4' }
  ]
};

// Body type presets for Female and Male
const bodyTypePresets = {
  female: {
    slim: { chest: 80, waist: 60, hip: 86, shoulder: 38, armLength: 56, inseam: 76, neck: 32, thigh: 50, calf: 34 },
    athletic: { chest: 88, waist: 65, hip: 92, shoulder: 42, armLength: 58, inseam: 76, neck: 34, thigh: 53, calf: 36 },
    regular: { chest: 86, waist: 68, hip: 94, shoulder: 40, armLength: 58, inseam: 76, neck: 34, thigh: 54, calf: 36 },
    curvy: { chest: 96, waist: 68, hip: 104, shoulder: 40, armLength: 58, inseam: 76, neck: 35, thigh: 58, calf: 37 },
    plus: { chest: 106, waist: 88, hip: 114, shoulder: 43, armLength: 59, inseam: 76, neck: 37, thigh: 64, calf: 40 }
  },
  male: {
    slim: { chest: 88, waist: 72, hip: 88, shoulder: 43, armLength: 62, inseam: 80, neck: 37, thigh: 52, calf: 35 },
    athletic: { chest: 100, waist: 79, hip: 95, shoulder: 47, armLength: 64, inseam: 82, neck: 39, thigh: 57, calf: 38 },
    regular: { chest: 98, waist: 82, hip: 96, shoulder: 46, armLength: 64, inseam: 82, neck: 39, thigh: 58, calf: 38 },
    muscular: { chest: 108, waist: 82, hip: 98, shoulder: 50, armLength: 65, inseam: 82, neck: 41, thigh: 61, calf: 40 },
    plus: { chest: 114, waist: 98, hip: 110, shoulder: 48, armLength: 64, inseam: 82, neck: 42, thigh: 65, calf: 42 }
  }
};

// Calculate Body Type dynamically from Measurements AND Height using calibrated biometric ratios & weighted prototype distance
const calculateBodyTypeFromMeasurements = (m, g = 'female', heightCm = null) => {
  if (!m) return 'regular';
  const baseH = g === 'male' ? 178 : 175;
  const currentH = Number(heightCm) && Number(heightCm) > 50 ? Number(heightCm) : baseH;
  // Height proportion factor: normalize measurements relative to the base height
  const hRatio = Math.max(0.7, Math.min(1.3, currentH / baseH));

  const rawChest = Number(m.chest) || 0;
  const rawWaist = Number(m.waist) || 0;
  const rawHip = Number(m.hip) || 0;
  const rawShoulder = Number(m.shoulder) || 0;

  // Normalized measurements according to height
  const chest = rawChest / hRatio;
  const waist = rawWaist / hRatio;
  const hip = rawHip / hRatio;
  const shoulder = rawShoulder / hRatio;

  // Waist-to-Height Ratio (WHtR) - decisive biometric metric
  const whtr = rawWaist / currentH;

  // 1. Precise Biometric Anthropometric Rules for definitive silhouettes
  if (g === 'female') {
    // Plus: high waist, high WHtR, or broad girth
    if (whtr >= 0.52 || waist >= 84 || chest >= 104 || hip >= 112) {
      return 'plus';
    }
    // Slim: petite bust, narrow waist, lean hips, low WHtR
    if (whtr <= 0.38 || (chest <= 82 && waist <= 62 && hip <= 88)) {
      return 'slim';
    }
    // Curvy (Dramatic Hourglass): defined waist relative to both hip and bust
    // Hip >= 100 with significant waist taper (hip - waist >= 32 or hip/waist >= 1.48) and bust >= 92
    if (hip >= 100 && (hip - waist >= 32 || (waist > 0 && hip / waist >= 1.48)) && chest >= 92) {
      return 'curvy';
    }
    // Athletic: prominent toned shoulders relative to waist and hips
    if (shoulder >= 42 && chest >= 87 && waist <= 66 && hip <= 93) {
      return 'athletic';
    }
  } else {
    // Male
    // Plus: high waist, high WHtR, or heavy chest
    if (whtr >= 0.53 || waist >= 92 || chest >= 112) {
      return 'plus';
    }
    // Slim: lean chest, narrow waist, low WHtR
    if (whtr <= 0.40 || (chest <= 90 && waist <= 74 && hip <= 90)) {
      return 'slim';
    }
    // Muscular (V-Taper): broad chest & shoulders with tight waist
    if (chest >= 105 && waist <= 84 && (chest - waist >= 22 || shoulder >= 49)) {
      return 'muscular';
    }
    // Athletic: toned shoulders and chest
    if (chest >= 98 && waist <= 80 && shoulder >= 46) {
      return 'athletic';
    }
  }

  // 2. Weighted Euclidean Distance matching against height-normalized biometric prototypes
  const gPresets = bodyTypePresets[g] || bodyTypePresets.female;
  let bestType = 'regular';
  let minDistance = Infinity;

  const weights = {
    chest: 1.8,
    waist: 2.5,
    hip: 2.2,
    shoulder: 1.4,
    thigh: 0.9
  };

  const normalizedInputs = {
    chest,
    waist,
    hip,
    shoulder,
    thigh: (Number(m.thigh) || 0) / hRatio
  };

  for (const [typeKey, pVals] of Object.entries(gPresets)) {
    let dist = 0;
    let counted = 0;
    for (const [field, w] of Object.entries(weights)) {
      const val = normalizedInputs[field];
      const pVal = Number(pVals[field]);
      if (val > 0 && pVal > 0) {
        const diff = val - pVal;
        dist += w * (diff * diff);
        counted += w;
      }
    }
    const normalizedDist = counted > 0 ? dist / counted : dist;
    if (normalizedDist < minDistance) {
      minDistance = normalizedDist;
      bestType = typeKey;
    }
  }
  return bestType;
};

const defaultFemaleMeasurements = bodyTypePresets.female.regular;
const defaultMaleMeasurements = bodyTypePresets.male.regular;

export function CreateModel() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const stageSectionRef = useRef(null);

  // 1. Gender state (Female or Male)
  const [gender, setGender] = useState('female');

  // 2. Profile Mode (Quick, Recommended, Accurate)
  const [profileMode, setProfileMode] = useState('recommended');

  // 3. Height state (Input draft fields)
  const [heightUnit, setHeightUnit] = useState('cm'); // 'cm' | 'ft'
  const [heightCm, setHeightCm] = useState(175);
  const [heightFeet, setHeightFeet] = useState(5);
  const [heightInches, setHeightInches] = useState(9);

  // 4. Body Type (slim, athletic, regular, curvy/muscular, plus)
  const [bodyType, setBodyType] = useState('regular');

  // 5. Applied Digital Twin Calibration State (Changes ONLY on "Submit Measurements" or direct preset selection)
  const [appliedHeightCm, setAppliedHeightCm] = useState(175);
  const [appliedHeightUnit, setAppliedHeightUnit] = useState('cm');
  const [appliedMeasurements, setAppliedMeasurements] = useState(defaultFemaleMeasurements);

  // 6. Measurements draft inputs
  const [measurements, setMeasurements] = useState(defaultFemaleMeasurements);
  const [showExtraMeasurements, setShowExtraMeasurements] = useState(false);

  // 7. Model Generation status
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  // Handle Switch Gender (Female vs Male)
  const handleSwitchGender = (newGender) => {
    if (newGender === gender) return;
    setGender(newGender);
    if (newGender === 'male') {
      setHeightCm(178);
      setHeightFeet(5);
      setHeightInches(10);
      setBodyType('regular');
      setAppliedHeightCm(178);
      setAppliedHeightUnit('cm');
      setAppliedMeasurements(defaultMaleMeasurements);
      setMeasurements(defaultMaleMeasurements);
      toast.info('Switched to Male Model profile');
    } else {
      setHeightCm(175);
      setHeightFeet(5);
      setHeightInches(9);
      setBodyType('regular');
      setAppliedHeightCm(175);
      setAppliedHeightUnit('cm');
      setAppliedMeasurements(defaultFemaleMeasurements);
      setMeasurements(defaultFemaleMeasurements);
      toast.info('Switched to Female Model profile');
    }
  };

  // Handle Height Unit Change
  const handleToggleHeightUnit = (unit) => {
    if (unit === heightUnit) return;
    setHeightUnit(unit);
    if (unit === 'ft') {
      const totalInches = heightCm / 2.54;
      const ft = Math.floor(totalInches / 12);
      const inches = Math.round(totalInches % 12);
      setHeightFeet(ft);
      setHeightInches(inches);
    } else {
      const cm = Math.round((heightFeet * 12 + heightInches) * 2.54);
      setHeightCm(cm);
    }
  };

  // Handle direct CM input change (synchronizes feet and inches)
  const handleHeightCmChange = (val) => {
    const raw = Number(val);
    const cm = isNaN(raw) ? 0 : raw;
    setHeightCm(cm);
    if (cm > 0) {
      const totalInches = cm / 2.54;
      setHeightFeet(Math.floor(totalInches / 12));
      setHeightInches(Math.round(totalInches % 12));
    }
  };

  // Handle direct Feet input change (synchronizes heightCm immediately)
  const handleHeightFeetChange = (val) => {
    const raw = Number(val);
    const ft = isNaN(raw) ? 0 : raw;
    setHeightFeet(ft);
    const cm = Math.round((ft * 12 + heightInches) * 2.54);
    setHeightCm(cm);
  };

  // Handle direct Inches input change (synchronizes heightCm immediately)
  const handleHeightInchesChange = (val) => {
    const raw = Number(val);
    const inch = isNaN(raw) ? 0 : raw;
    setHeightInches(inch);
    const cm = Math.round((heightFeet * 12 + inch) * 2.54);
    setHeightCm(cm);
  };

  // Stage View Controls in Right Column
  const [showBodySpecs, setShowBodySpecs] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(false);

  // Step-by-Step Outfit Dressing State (Select Clothes -> Select Model -> Wear Top -> Wear Jeans -> Rotate 360°)
  const [selectedTop, setSelectedTop] = useState(topGarmentOptions[0]);
  const [selectedJeans, setSelectedJeans] = useState(jeansGarmentOptions[0]);
  const [wornTop, setWornTop] = useState(null);
  const [wornBottom, setWornBottom] = useState(null);
  const [modelConfirmed, setModelConfirmed] = useState(false);

  // Clothing / Base Model Turnaround Selection for 360° Fitting
  const [selectedOutfitId, setSelectedOutfitId] = useState('athletic-grey-set');

  // Compute active 360 frames dynamically based on selected base model, gender, and body type
  const active360Frames = useMemo(() => {
    const outfit = clothingOptions.find((o) => o.id === selectedOutfitId) || clothingOptions[0];
    return outfit.getFrames(gender, bodyType);
  }, [selectedOutfitId, gender, bodyType]);

  const selectedOutfit = useMemo(() => {
    return clothingOptions.find((o) => o.id === selectedOutfitId) || clothingOptions[0];
  }, [selectedOutfitId]);

  const handleWearTopOnModel = () => {
    if (!selectedTop) return;
    if (selectedOutfitId === 'tailored-silhouette') {
      setSelectedOutfitId('athletic-grey-set');
    }
    setWornTop(selectedTop);
    setModelConfirmed(true);
    toast.success(`${selectedTop.name} fitted onto ${gender === 'male' ? 'Male' : 'Female'} Model!`);
  };

  const handleWearJeansOnModel = () => {
    if (!selectedJeans) return;
    if (selectedOutfitId === 'tailored-silhouette') {
      setSelectedOutfitId('athletic-grey-set');
    }
    setWornBottom(selectedJeans);
    setModelConfirmed(true);
    setIsAutoRotating(true);
    toast.success(`${selectedJeans.name} fitted! Model is now rotating 360° in your outfit.`);
    stageSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleWearBothAndRotate = () => {
    if (selectedOutfitId === 'tailored-silhouette') {
      setSelectedOutfitId('athletic-grey-set');
    }
    setWornTop(selectedTop);
    setWornBottom(selectedJeans);
    setModelConfirmed(true);
    setIsAutoRotating(true);
    toast.success(`Fitted ${selectedTop.name} + ${selectedJeans.name} and started 360° rotation!`);
  };

  const handleClearFittedOutfit = () => {
    setWornTop(null);
    setWornBottom(null);
    setIsAutoRotating(false);
    toast.info('Cleared layered outfit from model.');
  };

  const handleAddFittedToCart = () => {
    const items = [wornTop || selectedTop, wornBottom || selectedJeans].filter(Boolean);
    if (items.length === 0) return;
    items.forEach((item) => {
      addToCart({
        id: item.id,
        _id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category
      });
    });
    toast.success(`Added ${items.map((i) => i.name).join(' + ')} to your Shopping Bag!`);
  };

  // Handle individual measurement change: update values only without premature body tone changes.
  // Body Type and 3D avatar silhouette will ONLY update when "Submit Measurements" is clicked.
  const handleMeasurementChange = (field, value) => {
    const num = Number(value) || 0;
    setMeasurements((prev) => ({ ...prev, [field]: num }));
  };

  // Handle clicking a Body Type card: set body type and apply preset measurements
  const handleSelectBodyType = (typeId) => {
    setBodyType(typeId);
    const preset = bodyTypePresets[gender]?.[typeId];
    if (preset) {
      setMeasurements(preset);
      setAppliedMeasurements(preset);
    }
  };

  // Reset measurements
  const handleResetMeasurements = () => {
    const preset = bodyTypePresets[gender]?.[bodyType] || (gender === 'male' ? defaultMaleMeasurements : defaultFemaleMeasurements);
    setMeasurements(preset);
    toast.info('Measurements reset to standard proportions.');
  };

  // Submit & Apply Measurements
  const handleSubmitMeasurements = (e) => {
    if (e) e.preventDefault();
    // Calculate matching Body Type based on BOTH entered measurements AND entered height
    const detected = calculateBodyTypeFromMeasurements(measurements, gender, heightCm);
    setBodyType(detected);
    setAppliedHeightCm(heightCm);
    setAppliedHeightUnit(heightUnit);
    setAppliedMeasurements(measurements);
    setShowBodySpecs(true);   // Automatically open View Stats so user sees updated specs immediately
    setIsSynthesizing(true);

    try {
      localStorage.setItem('userBodyProfile', JSON.stringify({
        gender,
        bodyType: detected,
        measurements,
        heightCm,
        heightUnit,
        calibratedAt: new Date().toISOString()
      }));
    } catch (err) {}

    toast.info(`Applying ${gender === 'male' ? 'Male' : 'Female'} measurements & height (${heightCm} cm • ${measurements.chest} • ${measurements.waist} • ${measurements.hip} cm)...`);
    setTimeout(() => {
      setIsSynthesizing(false);
      toast.success(`Measurements submitted! ${gender === 'male' ? 'Male' : 'Female'} Digital Twin transformed to ${detected.toUpperCase()} body silhouette.`);
    }, 600);
  };

  // Save profile and proceed to Style Studio
  const handleSaveProfile = () => {
    setIsSynthesizing(true);
    toast.info(`Saving ${gender === 'male' ? 'Male' : 'Female'} body profile (${bodyType.toUpperCase()})...`);
    setTimeout(() => {
      setIsSynthesizing(false);
      toast.success('Body Profile saved! Opening Trial Style Studio...');
      navigate('/style-studio');
    }, 1200);
  };

  const activeBodyTypes = bodyTypeOptions[gender] || bodyTypeOptions.female;

  return (
    <div className="min-h-screen bg-[#FBFBFA] dark:bg-[#090909] text-neutral-900 dark:text-neutral-100 pt-24 pb-28">
      
      {/* 1. Header Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-neutral-200/80 dark:border-neutral-800">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 shadow-sm">
                <Sparkles size={12} />
                DIGITAL TWIN CREATOR
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-neutral-400 uppercase">
                {gender === 'male' ? 'MALE' : 'FEMALE'} FASHION AVATAR
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-950 dark:text-white">
              Create Your Model
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xl font-light leading-relaxed">
              Select your clothes (top &amp; jeans), choose your Female or Male model silhouette, dress the model step-by-step, and rotate 360° to inspect the fit.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/style-studio"
              className="px-5 py-3 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-bold uppercase tracking-[0.15em] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              Skip to Studio
            </Link>
            <button
              onClick={handleSaveProfile}
              className="px-6 py-3 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-[0.2em] hover:opacity-90 transition-all shadow-sm flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Save & Fit Outfits</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Grid: Left Body Profile Form + Right Model Preview */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN: EXACT "YOUR BODY PROFILE" CARD */}
          <div className="lg:col-span-7 bg-white dark:bg-[#121212] rounded-[28px] p-6 sm:p-8 border border-neutral-200/90 dark:border-neutral-800 shadow-[0_10px_35px_rgba(0,0,0,0.04)]">
            
            {/* Title Bar */}
            <div className="flex items-center justify-between pb-5 border-b border-neutral-100 dark:border-neutral-800 mb-6">
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold font-sans text-neutral-950 dark:text-white tracking-tight">
                  Your Body Profile
                </h2>
                <button 
                  type="button" 
                  title="Your body profile helps AI calculate realistic garment drape, sizing recommendations, and runway video rendering."
                  className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
                >
                  <HelpCircle size={17} />
                </button>
              </div>

              <button 
                onClick={handleSaveProfile}
                className="text-xs sm:text-[13px] font-semibold text-neutral-950 dark:text-white hover:text-neutral-600 dark:hover:text-neutral-300 hover:underline cursor-pointer"
              >
                Save Profile
              </button>
            </div>

            {/* GENDER SELECTOR: FEMALE VS MALE */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 mb-6 bg-neutral-100/70 dark:bg-neutral-900 rounded-2xl border border-neutral-200/60 dark:border-neutral-800">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 pl-2">
                Step 2 · Choose Model Gender:
              </span>
              <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-[#1a1a1a] rounded-xl shadow-xs border border-neutral-200/80 dark:border-neutral-700">
                <button
                  type="button"
                  onClick={() => {
                    handleSwitchGender('female');
                    setModelConfirmed(true);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    gender === 'female'
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-black shadow-xs'
                      : 'text-neutral-500 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <span className="text-sm">♀</span>
                  <span>Female Model</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSwitchGender('male');
                    setModelConfirmed(true);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    gender === 'male'
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-black shadow-xs'
                      : 'text-neutral-500 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <span className="text-sm">♂</span>
                  <span>Male Model</span>
                </button>
              </div>
            </div>

            {/* Mode Switcher Tabs (Quick, Recommended, Accurate) */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 p-1.5 bg-neutral-100/70 dark:bg-neutral-900 rounded-2xl mb-7">
              {/* Tab 1: Quick */}
              <button
                type="button"
                onClick={() => setProfileMode('quick')}
                className={`py-2.5 px-3 rounded-xl text-center transition-all cursor-pointer ${
                  profileMode === 'quick'
                    ? 'bg-white dark:bg-[#202020] text-neutral-900 dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <span className="block text-xs sm:text-sm font-bold leading-tight">Quick</span>
                <span className="block text-[10px] text-neutral-400 mt-0.5">Height + Body Type</span>
              </button>

              {/* Tab 2: Recommended */}
              <button
                type="button"
                onClick={() => setProfileMode('recommended')}
                className={`py-2.5 px-3 rounded-xl text-center transition-all cursor-pointer relative ${
                  profileMode === 'recommended'
                    ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <span className="block text-xs sm:text-sm font-bold leading-tight">Recommended</span>
                <span className={`block text-[10px] mt-0.5 ${profileMode === 'recommended' ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-400'}`}>+ Selfie</span>
              </button>

              {/* Tab 3: Accurate */}
              <button
                type="button"
                onClick={() => setProfileMode('accurate')}
                className={`py-2.5 px-3 rounded-xl text-center transition-all cursor-pointer ${
                  profileMode === 'accurate'
                    ? 'bg-white dark:bg-[#202020] text-neutral-900 dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <span className="block text-xs sm:text-sm font-bold leading-tight">Accurate</span>
                <span className="block text-[10px] text-neutral-400 mt-0.5">+ Full Measurements</span>
              </button>
            </div>

            {/* 1. Body Type Section (Female vs Male Dynamic Options) */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                  Body Type <span className="text-neutral-400 font-normal">({gender === 'male' ? 'Male' : 'Female'})</span>
                </label>
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                  Select silhouette
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {activeBodyTypes.map(type => {
                  const isSelected = bodyType === type.id;
                  return (
                    <div
                      key={type.id}
                      onClick={() => handleSelectBodyType(type.id)}
                      className={`group relative rounded-2xl p-2 sm:p-2.5 flex flex-col items-center cursor-pointer transition-all border ${
                        isSelected
                          ? 'border-neutral-950 dark:border-white ring-2 ring-neutral-950/20 dark:ring-white/20 bg-neutral-100 dark:bg-neutral-800 shadow-sm'
                          : 'border-neutral-200/80 dark:border-neutral-800 hover:border-neutral-400 bg-white dark:bg-neutral-900/50'
                      }`}
                    >
                      {/* Active Silhouette Badge */}
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-[8px] font-black uppercase tracking-wider shadow-xs">
                          Active
                        </div>
                      )}

                      {/* Mannequin Illustration */}
                      <div className="w-full h-24 sm:h-28 flex items-center justify-center p-0.5 overflow-hidden">
                        <img 
                          src={type.img} 
                          alt={type.label} 
                          className="h-full w-auto max-h-full object-contain filter group-hover:scale-105 transition-transform drop-shadow-xs" 
                        />
                      </div>

                      {/* Radio Circle */}
                      <div className="mt-2 mb-1 flex items-center justify-center">
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-colors ${
                          isSelected 
                            ? 'border-neutral-950 dark:border-white' 
                            : 'border-neutral-300 dark:border-neutral-600'
                        }`}>
                          {isSelected && (
                            <div className="w-2 h-2 rounded-full bg-neutral-950 dark:bg-white"></div>
                          )}
                        </div>
                      </div>

                      {/* Label */}
                      <span className={`text-[11px] sm:text-xs font-medium ${
                        isSelected 
                          ? 'text-neutral-950 dark:text-white font-bold' 
                          : 'text-neutral-600 dark:text-neutral-400'
                      }`}>
                        {type.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Body Measurements (Optional) */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                  Body Measurements <span className="text-neutral-400 font-normal">({gender === 'male' ? 'Male Proportions' : 'Female Proportions'})</span>
                </label>
              </div>

              {/* 6 Grid Inputs (Chest, Waist, Hip, Shoulder, Arm Length, Inseam) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
                
                {/* Chest */}
                <div>
                  <label className="block text-[11px] text-neutral-500 dark:text-neutral-400 mb-1">
                    Chest
                  </label>
                  <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                    <input 
                      type="number"
                      value={measurements.chest}
                      onChange={(e) => handleMeasurementChange('chest', e.target.value)}
                      className="w-full bg-transparent text-xs font-semibold text-neutral-900 dark:text-white focus:outline-none"
                    />
                    <span className="text-[11px] text-neutral-400 select-none">cm</span>
                  </div>
                </div>

                {/* Waist */}
                <div>
                  <label className="block text-[11px] text-neutral-500 dark:text-neutral-400 mb-1">
                    Waist
                  </label>
                  <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                    <input 
                      type="number"
                      value={measurements.waist}
                      onChange={(e) => handleMeasurementChange('waist', e.target.value)}
                      className="w-full bg-transparent text-xs font-semibold text-neutral-900 dark:text-white focus:outline-none"
                    />
                    <span className="text-[11px] text-neutral-400 select-none">cm</span>
                  </div>
                </div>

                {/* Hip */}
                <div>
                  <label className="block text-[11px] text-neutral-500 dark:text-neutral-400 mb-1">
                    Hip
                  </label>
                  <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                    <input 
                      type="number"
                      value={measurements.hip}
                      onChange={(e) => handleMeasurementChange('hip', e.target.value)}
                      className="w-full bg-transparent text-xs font-semibold text-neutral-900 dark:text-white focus:outline-none"
                    />
                    <span className="text-[11px] text-neutral-400 select-none">cm</span>
                  </div>
                </div>

                {/* Shoulder */}
                <div>
                  <label className="block text-[11px] text-neutral-500 dark:text-neutral-400 mb-1">
                    Shoulder
                  </label>
                  <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                    <input 
                      type="number"
                      value={measurements.shoulder}
                      onChange={(e) => handleMeasurementChange('shoulder', e.target.value)}
                      className="w-full bg-transparent text-xs font-semibold text-neutral-900 dark:text-white focus:outline-none"
                    />
                    <span className="text-[11px] text-neutral-400 select-none">cm</span>
                  </div>
                </div>

                {/* Arm Length */}
                <div>
                  <label className="block text-[11px] text-neutral-500 dark:text-neutral-400 mb-1">
                    Arm Length
                  </label>
                  <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                    <input 
                      type="number"
                      value={measurements.armLength}
                      onChange={(e) => handleMeasurementChange('armLength', e.target.value)}
                      className="w-full bg-transparent text-xs font-semibold text-neutral-900 dark:text-white focus:outline-none"
                    />
                    <span className="text-[11px] text-neutral-400 select-none">cm</span>
                  </div>
                </div>

                {/* Inseam */}
                <div>
                  <label className="block text-[11px] text-neutral-500 dark:text-neutral-400 mb-1">
                    Inseam
                  </label>
                  <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                    <input 
                      type="number"
                      value={measurements.inseam}
                      onChange={(e) => handleMeasurementChange('inseam', e.target.value)}
                      className="w-full bg-transparent text-xs font-semibold text-neutral-900 dark:text-white focus:outline-none"
                    />
                    <span className="text-[11px] text-neutral-400 select-none">cm</span>
                  </div>
                </div>

              </div>

              {/* Height Input (Shifted above additional measurements) */}
              <div className="mt-2 mb-3 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-[11px] font-bold text-neutral-700 dark:text-neutral-300">
                    Height
                  </label>
                  
                  {/* CM vs FT / IN Toggle Pill */}
                  <div className="flex items-center p-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-full border border-neutral-200/80 dark:border-neutral-700">
                    <button
                      type="button"
                      onClick={() => handleToggleHeightUnit('cm')}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        heightUnit === 'cm'
                          ? 'bg-neutral-950 text-white dark:bg-white dark:text-black shadow-xs'
                          : 'text-neutral-500 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      CM
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleHeightUnit('ft')}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        heightUnit === 'ft'
                          ? 'bg-neutral-950 text-white dark:bg-white dark:text-black shadow-xs'
                          : 'text-neutral-500 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      FT / IN
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {heightUnit === 'cm' ? (
                    <div className="flex-1 max-w-[200px] flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                      <input 
                        type="number"
                        min="100"
                        max="230"
                        value={heightCm || ''}
                        onChange={(e) => handleHeightCmChange(e.target.value)}
                        className="w-full bg-transparent text-sm font-semibold text-neutral-900 dark:text-white focus:outline-none"
                      />
                      <span className="text-xs text-neutral-400 uppercase font-medium pl-2 select-none">cm</span>
                    </div>
                  ) : (
                    <div className="flex-1 max-w-[240px] flex items-center gap-2">
                      <div className="flex-1 flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                        <input 
                          type="number"
                          min="3"
                          max="7"
                          value={heightFeet || ''}
                          onChange={(e) => handleHeightFeetChange(e.target.value)}
                          className="w-full bg-transparent text-sm font-semibold text-neutral-900 dark:text-white focus:outline-none"
                        />
                        <span className="text-xs text-neutral-400 pl-1 select-none">ft</span>
                      </div>
                      <div className="flex-1 flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 bg-neutral-50/50 dark:bg-neutral-900 focus-within:border-neutral-950 dark:focus-within:border-white focus-within:ring-1 focus-within:ring-neutral-950/20 dark:focus-within:ring-white/20">
                        <input 
                          type="number"
                          min="0"
                          max="11"
                          value={heightInches !== undefined ? heightInches : ''}
                          onChange={(e) => handleHeightInchesChange(e.target.value)}
                          className="w-full bg-transparent text-sm font-semibold text-neutral-900 dark:text-white focus:outline-none"
                        />
                        <span className="text-xs text-neutral-400 pl-1 select-none">in</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Links: Add more measurements + Reset */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setShowExtraMeasurements(!showExtraMeasurements)}
                  className="text-xs font-medium text-neutral-950 dark:text-white hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={13} />
                  <span>{showExtraMeasurements ? 'Hide additional measurements' : 'Add more measurements'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetMeasurements}
                  className="text-xs text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </button>
              </div>

              {/* Extra Optional Measurements Toggle (Neck, Thigh, Calf) */}
              {showExtraMeasurements && (
                <div className="grid grid-cols-3 gap-3 mt-3 mb-1 p-3 bg-neutral-50/80 dark:bg-neutral-900/40 rounded-xl border border-neutral-100 dark:border-neutral-800 animate-in fade-in">
                  <div>
                    <label className="block text-[11px] text-neutral-500 mb-1">Neck</label>
                    <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-white dark:bg-neutral-900">
                      <input 
                        type="number"
                        value={measurements.neck}
                        onChange={(e) => handleMeasurementChange('neck', e.target.value)}
                        className="w-full bg-transparent text-xs font-semibold focus:outline-none"
                      />
                      <span className="text-[11px] text-neutral-400">cm</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-neutral-500 mb-1">Thigh</label>
                    <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-white dark:bg-neutral-900">
                      <input 
                        type="number"
                        value={measurements.thigh}
                        onChange={(e) => handleMeasurementChange('thigh', e.target.value)}
                        className="w-full bg-transparent text-xs font-semibold focus:outline-none"
                      />
                      <span className="text-[11px] text-neutral-400">cm</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-neutral-500 mb-1">Calf</label>
                    <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-2 bg-white dark:bg-neutral-900">
                      <input 
                        type="number"
                        value={measurements.calf}
                        onChange={(e) => handleMeasurementChange('calf', e.target.value)}
                        className="w-full bg-transparent text-xs font-semibold focus:outline-none"
                      />
                      <span className="text-[11px] text-neutral-400">cm</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Measurements Button */}
              <div className="mt-3.5 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={handleSubmitMeasurements}
                  className="w-full py-3 px-4 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all cursor-pointer active:scale-95"
                >
                  <Check size={14} strokeWidth={2.5} />
                  <span>Submit Measurements</span>
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: GUIDED CLOTHES DRESSING & 360° ROTATING MODEL STAGE */}
          <div ref={stageSectionRef} className="lg:col-span-5 bg-white dark:bg-[#121212] rounded-[28px] p-6 sm:p-8 border border-neutral-200/90 dark:border-neutral-800 shadow-[0_10px_35px_rgba(0,0,0,0.04)] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg font-bold">
                    {gender === 'male' ? 'Male Digital Twin' : 'Female Digital Twin'}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 shadow-xs">
                    {bodyType}
                  </span>
                </div>
                <span className="text-[11px] text-neutral-500 dark:text-neutral-400 block mt-0.5 font-medium">
                  Body Type ({gender === 'male' ? 'Male' : 'Female'}): <strong className="text-neutral-950 dark:text-white uppercase font-bold">{bodyType}</strong> • {appliedHeightUnit === 'cm' ? `${appliedHeightCm} cm` : `${Math.floor((appliedHeightCm / 2.54) / 12)}' ${Math.round((appliedHeightCm / 2.54) % 12)}"`}
                </span>
              </div>

              {(wornTop || wornBottom) && (
                <button
                  type="button"
                  onClick={handleClearFittedOutfit}
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:border-neutral-950 dark:hover:border-white cursor-pointer"
                >
                  Clear Outfit
                </button>
              )}
            </div>

            {/* Guided Step Progress Strip */}
            <div className="grid grid-cols-4 gap-1.5 mb-4 p-1.5 rounded-2xl bg-neutral-100/80 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 text-center">
              <div className={`py-1.5 px-1 rounded-xl text-[9.5px] font-bold uppercase tracking-wider ${selectedTop || selectedJeans ? 'bg-white dark:bg-[#1e1e1e] text-neutral-950 dark:text-white shadow-xs' : 'text-neutral-400'}`}>
                1. Clothes
              </div>
              <div className={`py-1.5 px-1 rounded-xl text-[9.5px] font-bold uppercase tracking-wider ${modelConfirmed ? 'bg-white dark:bg-[#1e1e1e] text-neutral-950 dark:text-white shadow-xs' : 'text-neutral-500 dark:text-neutral-400'}`}>
                2. Model
              </div>
              <div className={`py-1.5 px-1 rounded-xl text-[9.5px] font-bold uppercase tracking-wider ${wornTop ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 shadow-xs' : 'text-neutral-500 dark:text-neutral-400'}`}>
                3. Top {wornTop ? '✓' : ''}
              </div>
              <div className={`py-1.5 px-1 rounded-xl text-[9.5px] font-bold uppercase tracking-wider ${wornBottom && isAutoRotating ? 'bg-emerald-600 text-white shadow-xs' : wornBottom ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 shadow-xs' : 'text-neutral-500 dark:text-neutral-400'}`}>
                4. Jeans 360° {wornBottom ? '✓' : ''}
              </div>
            </div>

            {/* Step 1 & 3: Select Top & Wear Top on Model */}
            <div className="mb-4 p-3.5 rounded-2xl bg-neutral-50/90 dark:bg-neutral-900/60 border border-neutral-200/70 dark:border-neutral-800">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
                  <Shirt size={13} />
                  <span>Select Top ({selectedTop?.name})</span>
                </span>
                <button
                  type="button"
                  onClick={handleWearTopOnModel}
                  className="px-3 py-1.5 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-[10px] font-bold uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  {wornTop?.id === selectedTop?.id ? 'Top Fitted ✓' : 'Wear Top on Model'}
                </button>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {topGarmentOptions.map((top) => {
                  const isPicked = selectedTop?.id === top.id;
                  const isWorn = wornTop?.id === top.id;
                  return (
                    <button
                      key={top.id}
                      type="button"
                      onClick={() => setSelectedTop(top)}
                      className={`shrink-0 w-[96px] p-2 rounded-xl border text-left transition-all cursor-pointer relative ${
                        isPicked
                          ? 'border-neutral-950 dark:border-white bg-white dark:bg-[#1b1b1b] shadow-sm ring-1 ring-neutral-950 dark:ring-white'
                          : 'border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-[#151515] hover:border-neutral-400'
                      }`}
                    >
                      {isWorn && (
                        <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-600 text-white text-[9px] flex items-center justify-center font-bold">
                          ✓
                        </span>
                      )}
                      <div className="w-full h-14 flex items-center justify-center mb-1.5">
                        <img
                          src={top.image}
                          alt={top.name}
                          style={{ filter: top.filter !== 'none' ? top.filter : undefined }}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="text-[10px] font-bold truncate text-neutral-900 dark:text-white">{top.name}</div>
                      <div className="text-[9px] text-neutral-400 truncate">${top.price}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Select Jeans & Wear Jeans + Rotate 360° */}
            <div className="mb-4 p-3.5 rounded-2xl bg-neutral-50/90 dark:bg-neutral-900/60 border border-neutral-200/70 dark:border-neutral-800">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">
                  Select Jeans ({selectedJeans?.name})
                </span>
                <button
                  type="button"
                  onClick={handleWearJeansOnModel}
                  className="px-3 py-1.5 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-[10px] font-bold uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  {wornBottom?.id === selectedJeans?.id ? 'Jeans Fitted ✓' : 'Wear Jeans & Rotate'}
                </button>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {jeansGarmentOptions.map((jeans) => {
                  const isPicked = selectedJeans?.id === jeans.id;
                  const isWorn = wornBottom?.id === jeans.id;
                  return (
                    <button
                      key={jeans.id}
                      type="button"
                      onClick={() => setSelectedJeans(jeans)}
                      className={`shrink-0 w-[104px] p-2 rounded-xl border text-left transition-all cursor-pointer relative ${
                        isPicked
                          ? 'border-neutral-950 dark:border-white bg-white dark:bg-[#1b1b1b] shadow-sm ring-1 ring-neutral-950 dark:ring-white'
                          : 'border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-[#151515] hover:border-neutral-400'
                      }`}
                    >
                      {isWorn && (
                        <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-600 text-white text-[9px] flex items-center justify-center font-bold">
                          ✓
                        </span>
                      )}
                      <div className="w-full h-14 flex items-center justify-center mb-1.5">
                        <img
                          src={jeans.image}
                          alt={jeans.name}
                          style={{ filter: jeans.filter !== 'none' ? jeans.filter : undefined }}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="text-[10px] font-bold truncate text-neutral-900 dark:text-white">{jeans.name}</div>
                      <div className="text-[9px] text-neutral-400 truncate">${jeans.price}</div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleWearBothAndRotate}
                className="mt-2.5 w-full py-2 px-3 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:border-neutral-950 dark:hover:border-white text-[10.5px] font-bold uppercase tracking-wider text-neutral-900 dark:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Play size={11} />
                <span>Wear Full Look ({selectedTop?.name} + {selectedJeans?.name}) &amp; Rotate 360°</span>
              </button>
            </div>

            {/* Base Model Turnaround Preset */}
            <div className="mb-3.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Base Model Pose:
                </span>
                <span className="text-[10.5px] font-medium text-neutral-400">
                  {active360Frames.length} Frames (360°)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {clothingOptions.slice(0, 4).map((opt) => {
                  const isSelected = selectedOutfitId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOutfitId(opt.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950 shadow-sm'
                          : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600'
                      }`}
                    >
                      <div className="text-[10.5px] font-bold truncate leading-tight">{opt.name}</div>
                      <div className={`text-[9px] uppercase tracking-wider mt-0.5 truncate ${isSelected ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-400'}`}>
                        {opt.category}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Model Visual Stage Display (360° Sprite/Frame Sequence Viewer) */}
            <div 
              className="relative rounded-2xl bg-gradient-to-b from-neutral-50 via-neutral-100 to-neutral-200/50 dark:from-[#181818] dark:via-[#141414] dark:to-[#0c0c0c] border border-neutral-200/70 dark:border-neutral-800 flex flex-col items-center justify-between p-3.5 min-h-[620px] sm:min-h-[660px] select-none overflow-hidden group shadow-inner"
            >
              {/* Top Controls Bar: Stats Button + Minimal Auto-Rotate */}
              <div className="w-full flex items-center justify-between gap-2 z-20">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowBodySpecs(!showBodySpecs);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 hover:bg-black text-white text-[10px] font-bold tracking-wider backdrop-blur-md border border-white/20 shadow-md transition-all cursor-pointer active:scale-95"
                >
                  <Info size={12} className="text-neutral-400" />
                  <span>{showBodySpecs ? 'Hide Stats' : 'View Stats'}</span>
                </button>

                {(wornTop || wornBottom) && (
                  <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 text-white text-[10px] backdrop-blur-md border border-white/15">
                    {wornTop && (
                      <span className="inline-flex items-center gap-1">
                        <span>{wornTop.name}</span>
                        <button type="button" onClick={() => setWornTop(null)} aria-label="Remove worn top" className="hover:text-red-300 cursor-pointer">
                          <X size={10} />
                        </button>
                      </span>
                    )}
                    {wornTop && wornBottom && <span className="text-white/40">+</span>}
                    {wornBottom && (
                      <span className="inline-flex items-center gap-1">
                        <span>{wornBottom.name}</span>
                        <button type="button" onClick={() => setWornBottom(null)} aria-label="Remove worn jeans" className="hover:text-red-300 cursor-pointer">
                          <X size={10} />
                        </button>
                      </span>
                    )}
                  </div>
                )}

                {/* Minimal Auto Rotate Toggle */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAutoRotating(!isAutoRotating);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider backdrop-blur-md border transition-all cursor-pointer active:scale-95 ${
                    isAutoRotating
                      ? 'bg-white text-neutral-950 border-white shadow-md'
                      : 'bg-black/80 hover:bg-black border-white/20 text-white'
                  }`}
                >
                  {isAutoRotating ? <Pause size={11} /> : <Play size={11} />}
                  <span>{isAutoRotating ? 'Pause 360°' : 'Rotate 360°'}</span>
                </button>
              </div>

              {/* Specs Popup Card shown on user request or upon submitting measurements */}
              {showBodySpecs && (
                <div className="absolute top-14 left-3.5 p-4 bg-neutral-950/95 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl flex flex-col gap-2 animate-in fade-in slide-in-from-top-2 w-72 z-30 text-white">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-neutral-400">
                      {gender === 'male' ? 'MALE DIGITAL TWIN' : 'FEMALE DIGITAL TWIN'}
                    </span>
                    <button 
                      type="button" 
                      onClick={() => setShowBodySpecs(false)}
                      className="text-neutral-400 hover:text-white text-xs px-1 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-neutral-300">Body Type ({gender === 'male' ? 'Male' : 'Female'}):</span>
                    <span className="bg-neutral-800 text-white border border-neutral-700 text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full">
                      {bodyType}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-neutral-300">Chest • Waist • Hip:</span>
                    <span className="font-bold text-white tracking-wider">
                      {appliedMeasurements.chest} • {appliedMeasurements.waist} • {appliedMeasurements.hip} cm
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-neutral-300">Height:</span>
                    <span className="font-bold text-neutral-200">
                      {appliedHeightUnit === 'cm' ? `${appliedHeightCm} cm` : `${Math.floor((appliedHeightCm / 2.54) / 12)}' ${Math.round((appliedHeightCm / 2.54) % 12)}"`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/10">
                    <span className="text-neutral-400">Silhouette Match:</span>
                    <span className="text-emerald-400 font-bold uppercase text-[10px] tracking-wider">
                      ✓ Calibrated
                    </span>
                  </div>
                </div>
              )}

              {/* Center 360 Viewer */}
              <div className="relative flex-1 w-full h-[540px] sm:h-[580px] flex items-center justify-center my-1 overflow-hidden">
                <Model360Viewer
                  frames={active360Frames}
                  totalFrames={active360Frames.length}
                  sensitivity={viewerConfig.dragSensitivity}
                  loop={viewerConfig.loop}
                  autoPlay={isAutoRotating}
                  autoPlaySpeed={viewerConfig.autoPlaySpeed}
                  preloadImages={viewerConfig.preloadImages}
                  alt={`${gender} Digital Twin 360 wearing ${selectedOutfit.name}`}
                  className="h-full w-full min-h-[520px]"
                  gender={gender}
                  heightCm={appliedHeightCm}
                  measurements={appliedMeasurements}
                  wornTop={wornTop}
                  wornBottom={wornBottom}
                />
              </div>

              {/* Center Overlay if Synthesizing Measurements */}
              {isSynthesizing && (
                <div className="absolute inset-0 bg-black/85 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 text-center animate-in fade-in">
                  <div className="w-12 h-12 rounded-full border-2 border-t-white border-r-white/50 border-b-transparent border-l-transparent animate-spin mb-4"></div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-1">
                    UPDATING {gender.toUpperCase()} AVATAR
                  </span>
                  <p className="text-xs text-neutral-300 font-light max-w-xs">
                    Calibrating cloth drape physics with your exact body measurements...
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Card placed BELOW Model (Legs and feet completely free and visible!) */}
            <div className="mt-3.5 bg-neutral-900 dark:bg-[#1a1a1a] text-white rounded-2xl p-3.5 border border-neutral-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs text-neutral-300">
                <span className="font-medium">Measurements (B-W-H):</span>
                <span className="font-bold text-white tracking-wider">{measurements.chest} - {measurements.waist} - {measurements.hip} cm</span>
              </div>
              <div className="flex items-center justify-between text-xs text-neutral-300 pt-2 border-t border-neutral-800">
                <span className="font-medium">Active Silhouette:</span>
                <span className="font-bold text-neutral-100 uppercase tracking-wider">{bodyType} ({gender})</span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-2.5">
              <button
                type="button"
                onClick={handleAddFittedToCart}
                className="w-full py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:border-neutral-950 dark:hover:border-white text-neutral-950 dark:text-white font-bold text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
              >
                <ShoppingBag size={14} />
                <span>Add Fitted Outfit to Bag (${(wornTop?.price || selectedTop?.price || 0) + (wornBottom?.price || selectedJeans?.price || 0)})</span>
              </button>

              <button
                onClick={handleSaveProfile}
                className="w-full py-3.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-850 dark:hover:bg-neutral-200 font-bold text-xs uppercase tracking-[0.2em] shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
              >
                <Sparkles size={14} />
                <span>Save {gender === 'male' ? 'Male' : 'Female'} Profile & Fit in Studio</span>
              </button>

              <Link
                to="/style-studio"
                className="block text-center text-[11px] font-semibold text-neutral-500 hover:text-black dark:hover:text-white uppercase tracking-wider transition-colors"
              >
                Go to Style Studio Directly →
              </Link>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
export default CreateModel;
