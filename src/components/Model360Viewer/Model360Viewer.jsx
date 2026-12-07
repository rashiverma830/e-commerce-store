import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Compass, RotateCcw, Play, Pause } from 'lucide-react';
import './Model360Viewer.css';

/**
 * Premium 60 FPS Interactive 360° Fashion Model & Product Viewer
 * 
 * Features:
 * - Card Coverage: Model scaled to cover and fill the stage card majestically (head to toe).
 * - Buttery Smooth Physics: Continuous target-angle tracking with sub-pixel LERP damping.
 * - Direct 1:1 Mouse Control: Drag displacement maps proportionally to rotation without wild spinning.
 * - Razor-Sharp Single Model: Zero ghosting, zero double hands, zero blur. Full HD clarity.
 * - Soft Floor Shadow: Realistic runway ground contact directly under shoes.
 * - Natural Inertia & Momentum: Glides and coasts smoothly on pointer release.
 * - Isolated Mouse Wheel Rotation: Smooth wheel scrub without affecting page scroll.
 * - Mobile Touch Support: Smooth swipe with pan-y preservation.
 */
export function Model360Viewer({
  frames = [],
  totalFrames,
  sensitivity = 14,
  loop = true,
  initialFrame = 0,
  autoPlay = false,
  autoPlaySpeed = 140,
  preloadImages = true,
  showHint = true,
  showControls = false,
  showTimeline = true,
  alt = '360 Product Model View',
  className = '',
  onFrameChange,
  // Dynamic Biometric Body Props
  gender = 'female',
  heightCm = 175,
  measurements = null,
  // Layered Worn Garments (rendered on rotating 360° model)
  wornTop = null,
  wornBottom = null
}) {
  // Normalize frames to array of string URLs
  const normalizedFrames = useMemo(() => {
    if (!Array.isArray(frames)) return [];
    return frames.map((f) => (typeof f === 'string' ? f : f?.src || '')).filter(Boolean);
  }, [frames]);

  const frameCount = totalFrames || normalizedFrames.length || 1;
  const isSingleFrame = normalizedFrames.length <= 1;

  // Interaction & UI State
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [imagesReady, setImagesReady] = useState(false);
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState(initialFrame);
  const [timelinePercent, setTimelinePercent] = useState(0);

  // Sync isPlaying with autoPlay prop
  useEffect(() => {
    setIsPlaying(autoPlay);
  }, [autoPlay]);

  // Canvas & Physics Refs
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const loadedImagesMap = useRef(new Map());
  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);
  const velocityRef = useRef(0);
  const lastClientXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const isPointerDownRef = useRef(false);
  const containerWidthRef = useRef(450);

  // Biometric Morphing Scaling Refs
  const scaleXRef = useRef(1.0);
  const scaleYRef = useRef(1.0);

  const baseRef = useMemo(() => {
    return gender === 'male'
      ? { height: 178, chest: 98, waist: 82, hip: 96 }
      : { height: 175, chest: 86, waist: 68, hip: 94 };
  }, [gender]);

  const heightScaleTarget = useMemo(() => {
    if (!heightCm) return 1.0;
    // Realistically scale model height from 4'0" (120 cm) up to 7'0" (215 cm)
    return Math.max(0.68, Math.min(1.15, heightCm / baseRef.height));
  }, [heightCm, baseRef.height]);

  const widthScaleTarget = useMemo(() => {
    if (!measurements) return 1.0;
    const cRatio = (Number(measurements.chest) || baseRef.chest) / baseRef.chest;
    const wRatio = (Number(measurements.waist) || baseRef.waist) / baseRef.waist;
    const hRatio = (Number(measurements.hip) || baseRef.hip) / baseRef.hip;
    const avg = (cRatio * 0.35) + (wRatio * 0.35) + (hRatio * 0.30);
    return Math.max(0.88, Math.min(1.18, avg));
  }, [measurements, baseRef]);

  // Live Refs for 60 FPS Canvas Loop (avoids restarting animation loop when garments or props update)
  const genderRef = useRef(gender);
  const heightScaleTargetRef = useRef(heightScaleTarget);
  const widthScaleTargetRef = useRef(widthScaleTarget);
  const wornTopRef = useRef(wornTop);
  const wornBottomRef = useRef(wornBottom);
  const garmentImageCacheRef = useRef(new Map());

  genderRef.current = gender;
  heightScaleTargetRef.current = heightScaleTarget;
  widthScaleTargetRef.current = widthScaleTarget;
  wornTopRef.current = wornTop;
  wornBottomRef.current = wornBottom;

  // Preload layered garment images whenever selection changes
  useEffect(() => {
    [wornTop?.image, wornBottom?.image].filter(Boolean).forEach((src) => {
      if (!garmentImageCacheRef.current.has(src)) {
        const img = new Image();
        img.src = src;
        garmentImageCacheRef.current.set(src, img);
      }
    });
  }, [wornTop?.image, wornBottom?.image]);

  // Sync angle if initialFrame changes
  useEffect(() => {
    if (frameCount > 0) {
      const initAngle = (initialFrame / frameCount) * 360;
      targetAngleRef.current = initAngle;
      currentAngleRef.current = initAngle;
    }
  }, [initialFrame, frameCount]);

  // Progressive preloading of images keyed by frame list
  const framesKey = useMemo(() => normalizedFrames.join('|'), [normalizedFrames]);
  useEffect(() => {
    if (!normalizedFrames.length) return;

    let isMounted = true;
    let loadedCount = 0;

    normalizedFrames.forEach((src, idx) => {
      const img = new Image();
      img.src = src;

      const onDone = () => {
        if (!isMounted) return;
        loadedImagesMap.current.set(idx, img);
        loadedCount++;
        if (idx === 0 || loadedCount >= normalizedFrames.length) {
          setImagesReady(true);
        }
      };

      img.onload = onDone;
      img.onerror = onDone;
    });

    return () => {
      isMounted = false;
    };
  }, [framesKey]);

  // 60 FPS MAIN RENDER & PHYSICS ENGINE LOOP
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);

      const container = containerRef.current;
      if (!container) return;

      // 1. Stable container measurements (prevents recursive resize shrinking)
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;

      // 2. Momentum coasting / Autoplay when not actively dragging
      if (!isPointerDownRef.current) {
        if (Math.abs(velocityRef.current) > 0.02) {
          targetAngleRef.current += velocityRef.current;
          velocityRef.current *= 0.92; // Smooth aerodynamic friction decay
        } else {
          velocityRef.current = 0;
          if (isPlaying) {
            targetAngleRef.current += 0.35; // Gentle, elegant runway turntable speed
          }
        }
      }

      // 3. Buttery LERP Damping: smooth continuous interpolation towards target angle
      const angleDiff = targetAngleRef.current - currentAngleRef.current;
      currentAngleRef.current += angleDiff * 0.22; // 22% blend per frame = fluid 60 FPS response

      // 4. Keep angle in positive 0..360 continuous space
      const normAngle = ((currentAngleRef.current % 360) + 360) % 360;

      // 5. Calculate active frame index cleanly (centered sectors)
      const step = 360 / Math.max(frameCount, 1);
      const activeFrameIndex = Math.floor((normAngle + step / 2) / step) % frameCount;

      if (activeFrameIndex !== currentFrameDisplay) {
        setCurrentFrameDisplay(activeFrameIndex);
        if (onFrameChange) onFrameChange(activeFrameIndex);
      }

      // Update timeline indicator percent smoothly
      const progress = normAngle / 360;
      setTimelinePercent(progress);

      // 6. High-DPI Canvas Sizing directly matching container
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetCanvasW = Math.round(w * dpr);
      const targetCanvasH = Math.round(h * dpr);

      if (canvas.width !== targetCanvasW || canvas.height !== targetCanvasH) {
        canvas.width = targetCanvasW;
        canvas.height = targetCanvasH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Morph damping towards biometric target proportions
      scaleXRef.current += (widthScaleTargetRef.current - scaleXRef.current) * 0.14;
      scaleYRef.current += (heightScaleTargetRef.current - scaleYRef.current) * 0.14;

      // 7. Realistic Runway Ground Shadow directly under shoe soles
      const shadowY = h - 14;
      const shadowH = 18;

      // 8. Draw Active Model Image COVERING THE CARD (Full Tall Runway Presence with Custom Biometric Sizing)
      const currentImg = loadedImagesMap.current.get(activeFrameIndex) || loadedImagesMap.current.get(0);
      if (currentImg && currentImg.complete && currentImg.naturalWidth > 0) {
        const aspect = currentImg.naturalWidth / currentImg.naturalHeight;
        
        // Model COVERS stage card height scaled by user's biometric height and width proportions
        const targetH = h * 0.98 * scaleYRef.current;
        const targetW = targetH * aspect * scaleXRef.current;
        const x = (w - targetW) / 2;
        // Shoe soles are at y = 0.982 of image height: plant cleanly on floor shadow
        const y = shadowY - (0.982 * targetH) + 2;

        // Dynamic Runway Floor Shadow scales directly with model body width
        const shadowW = Math.min(targetW * 0.60, 290);
        ctx.save();
        ctx.beginPath();
        const shadowGrad = ctx.createRadialGradient(
          w / 2, shadowY, 4,
          w / 2, shadowY, shadowW / 2
        );
        shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.32)');
        shadowGrad.addColorStop(0.45, 'rgba(0, 0, 0, 0.09)');
        shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.scale(1, shadowH / shadowW);
        ctx.arc(w / 2, shadowY * (shadowW / shadowH), shadowW / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.globalAlpha = 1.0;
        ctx.drawImage(currentImg, x, y, targetW, targetH);

        // 9. Draw Layered Garments (Jeans first, then Top over waistband) synced with 360° rotation
        const activeGender = genderRef.current;
        const rad = (normAngle * Math.PI) / 180;
        const turnWidthFactor = 0.44 + 0.56 * Math.abs(Math.cos(rad));
        const isBackView = normAngle > 105 && normAngle < 255;

        const drawGarmentLayer = (garment, anchor) => {
          if (!garment?.image) return;
          const gImg = garmentImageCacheRef.current.get(garment.image);
          if (!gImg || !gImg.complete || gImg.naturalWidth === 0) return;

          const gw = targetW * anchor.w * (garment.fitScale?.w || 1) * turnWidthFactor;
          const gh = targetH * anchor.h * (garment.fitScale?.h || 1);
          const gx = w / 2 - gw / 2;
          const gy = y + targetH * anchor.y;

          ctx.save();
          const baseFilter = garment.filter && garment.filter !== 'none' ? garment.filter : '';
          const shadeFilter = isBackView ? 'brightness(0.88)' : '';
          const combinedFilter = [baseFilter, shadeFilter].filter(Boolean).join(' ');
          if (combinedFilter && 'filter' in ctx) {
            ctx.filter = combinedFilter;
          }
          ctx.drawImage(gImg, gx, gy, gw, gh);
          ctx.restore();
        };

        const bottomAnchor = activeGender === 'male'
          ? { y: 0.415, w: 0.45, h: 0.475 }
          : { y: 0.315, w: 0.34, h: 0.585 };
        const topAnchor = activeGender === 'male'
          ? { y: 0.168, w: 0.56, h: 0.305 }
          : { y: 0.158, w: 0.445, h: 0.275 };

        drawGarmentLayer(wornBottomRef.current, bottomAnchor);
        drawGarmentLayer(wornTopRef.current, topAnchor);
      }

      ctx.restore();
    };

    animId = requestAnimationFrame(renderLoop);

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [frameCount, isPlaying, currentFrameDisplay, onFrameChange]);

  const triggerInteracted = () => {
    if (!hasInteracted) setHasInteracted(true);
  };

  // Pointer Down (Mouse click / Mobile touch start)
  const handlePointerDown = (e) => {
    if (isSingleFrame) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;

    triggerInteracted();
    isPointerDownRef.current = true;
    setIsDragging(true);
    setIsPlaying(false);
    velocityRef.current = 0;

    lastClientXRef.current = e.clientX;
    lastTimeRef.current = performance.now();

    if (containerRef.current) {
      containerWidthRef.current = containerRef.current.clientWidth || 450;
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}
  };

  // Pointer Move (Direct 1:1 Proportional Smooth Rotation: "kitna mouse ghumu utna hoye")
  const handlePointerMove = (e) => {
    if (!isPointerDownRef.current || isSingleFrame) return;

    const currentX = e.clientX;
    const now = performance.now();
    const deltaX = currentX - lastClientXRef.current;
    const dt = Math.max(now - lastTimeRef.current, 8);

    // Full horizontal drag across container width gives ~360° turn (~0.8° per pixel)
    const width = containerWidthRef.current || 450;
    const degPerPx = 360 / Math.max(width, 220);
    const angleDelta = deltaX * degPerPx;

    // Drag right (deltaX > 0) -> rotates clockwise (model turns right)
    // Drag left (deltaX < 0) -> rotates counter-clockwise (model turns left)
    targetAngleRef.current += angleDelta;

    // Track smoothed instant velocity for release momentum
    const instantVelocity = (angleDelta / dt) * 16.67;
    velocityRef.current = velocityRef.current * 0.35 + instantVelocity * 0.65;

    lastClientXRef.current = currentX;
    lastTimeRef.current = now;
  };

  // Pointer Up / Release (Smooth momentum glide hand-off)
  const handlePointerUp = (e) => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    setIsDragging(false);

    // Clamp maximum release speed to prevent jarring spin
    velocityRef.current = Math.max(-4.5, Math.min(4.5, velocityRef.current));

    try {
      if (e?.pointerId !== undefined && e.currentTarget?.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch (err) {}
  };

  // Mouse Wheel (Isolated smooth rotation)
  const handleWheel = (e) => {
    if (isSingleFrame) return;

    e.preventDefault();
    e.stopPropagation();
    triggerInteracted();
    setIsPlaying(false);

    const delta = e.deltaY || e.deltaX;
    if (Math.abs(delta) < 2) return;

    const dir = delta > 0 ? 1 : -1;
    const wheelStep = dir * 14;
    targetAngleRef.current += wheelStep;
    velocityRef.current = dir * 1.8;
  };

  // Reset to initial frame
  const handleReset = (e) => {
    e.stopPropagation();
    const initAngle = (initialFrame / frameCount) * 360;
    targetAngleRef.current = initAngle;
    currentAngleRef.current = initAngle;
    velocityRef.current = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      className={`model-360-viewer-container ${isDragging ? 'is-dragging' : ''} ${isSingleFrame ? 'single-frame' : ''} ${className}`}
    >
      {/* 60 FPS Hardware-Accelerated Canvas */}
      <canvas
        ref={canvasRef}
        className="model-360-canvas"
      />

      {/* Fallback Static Image while canvas images are buffering */}
      {!imagesReady && normalizedFrames[0] && (
        <img
          src={normalizedFrames[0]}
          alt={alt}
          className="model-360-frame-image absolute inset-0 m-auto pointer-events-none z-0"
        />
      )}

      {/* Minimal Luxury Floating Hint: Fades out on first drag interaction */}
      {showHint && !isSingleFrame && (
        <div
          className={`absolute bottom-5 inset-x-0 flex flex-col items-center justify-center pointer-events-none z-20 model-360-hint-badge ${
            hasInteracted ? 'faded' : ''
          }`}
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-black/90 backdrop-blur-md border border-neutral-200/80 dark:border-white/20 shadow-sm text-neutral-800 dark:text-neutral-200">
            <Compass size={13} className="text-neutral-900 dark:text-white animate-spin" style={{ animationDuration: '8s' }} />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Drag ← → to rotate 360°
            </span>
          </div>
        </div>
      )}

      {/* Subtle Rotation Timeline Scrub Indicator */}
      {showTimeline && !isSingleFrame && frameCount > 1 && (
        <div className="absolute bottom-2 w-3/4 h-1 rounded-full bg-neutral-300/40 dark:bg-white/10 overflow-hidden pointer-events-none z-10">
          <div
            className="h-full bg-neutral-900 dark:bg-white rounded-full transition-transform duration-75"
            style={{
              width: `${Math.max(100 / frameCount, 12)}%`,
              transform: `translateX(${timelinePercent * ((frameCount - 1) * 100)}%)`
            }}
          />
        </div>
      )}

      {/* Optional Top Controls (Auto-Play / Reset) */}
      {showControls && !isSingleFrame && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(!isPlaying);
            }}
            className="p-1.5 rounded-full bg-black/70 hover:bg-black text-white text-xs border border-white/20 shadow-sm transition-all cursor-pointer"
            title={isPlaying ? 'Pause Auto-Rotate' : 'Auto 360°'}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-full bg-black/70 hover:bg-black text-white text-xs border border-white/20 shadow-sm transition-all cursor-pointer"
            title="Reset Angle"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      )}
    </div>
  );
}

export default Model360Viewer;
