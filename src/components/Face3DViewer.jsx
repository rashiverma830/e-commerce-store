import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Download, 
  Layers, 
  Eye, 
  Maximize2, 
  RefreshCw, 
  Sparkles, 
  Compass 
} from 'lucide-react';
import { toast } from 'sonner';

/**
 * Interactive 3D Face Viewport powered by Three.js
 * Supports OrbitControls, presets, zoom, wireframe toggle, PBR lighting, and GLB export.
 */
export const Face3DViewer = forwardRef(function Face3DViewer({
  modelUrl,
  geometryUrl,
  stats,
  isGenerating = false,
  generationProgress = '',
  onDownload,
  className = ''
}, ref) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const meshRef = useRef(null);
  const animFrameRef = useRef(null);

  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [wireframe, setWireframe] = useState(false);
  const [viewMode, setViewMode] = useState('textured'); // 'textured' or 'clay'
  const [activeAngle, setActiveAngle] = useState('front');

  // Initialize Three.js Scene, Camera, Lights, and OrbitControls
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 580;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0e0e11);

    // Subtle 3D ground grid
    const gridHelper = new THREE.GridHelper(4, 20, 0x33333e, 0x1a1a24);
    gridHelper.position.y = -1.5;
    scene.add(gridHelper);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 3.2);
    cameraRef.current = camera;

    // 3. Renderer with antialiasing and tone mapping
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.2;
    controls.maxDistance = 6.0;
    controls.maxPolarAngle = Math.PI * 0.85;
    controls.minPolarAngle = Math.PI * 0.15;
    controlsRef.current = controls;

    // 5. Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.4);
    keyLight.position.set(2.5, 3.5, 3.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0f0ff, 0.7);
    fillLight.position.set(-3.0, 1.5, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.9);
    rimLight.position.set(0, 2.5, -3.0);
    scene.add(rimLight);

    // 6. Animation Loop
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 7. Resize Observer
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Load Model when modelUrl changes
  useEffect(() => {
    if (!modelUrl || !sceneRef.current) return;

    setIsLoadingModel(true);
    setLoadError(null);

    // Remove previous model mesh
    if (meshRef.current) {
      sceneRef.current.remove(meshRef.current);
      meshRef.current.traverse?.((child) => {
        if (child.isMesh) {
          child.geometry?.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
            else child.material.dispose();
          }
        }
      });
      meshRef.current = null;
    }

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        const root = gltf.scene || gltf.scenes[0];
        if (!root) {
          setLoadError('Failed to parse 3D scene from GLB');
          setIsLoadingModel(false);
          return;
        }

        // Center and scale mesh
        const box = new THREE.Box3().setFromObject(root);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        root.position.sub(center);
        root.position.y += 0.1; // Centered vertically

        // Apply custom material properties
        root.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            if (child.material) {
              child.material.wireframe = wireframe;
              child.material.roughness = 0.65;
              child.material.metalness = 0.05;
              child.material.side = THREE.DoubleSide;
            }
          }
        });

        meshRef.current = root;
        sceneRef.current.add(root);

        // Reset camera position to front
        resetCamera();
        setIsLoadingModel(false);
      },
      undefined,
      (err) => {
        console.error('Error loading GLB:', err);
        setLoadError('Failed to load 3D GLB model. Rebuilding from geometry...');
        setIsLoadingModel(false);
      }
    );
  }, [modelUrl]);

  // Update wireframe mode
  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.wireframe = wireframe;
        }
      });
    }
  }, [wireframe]);

  // Update Clay vs Textured View Mode
  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.traverse((child) => {
        if (child.isMesh && child.material) {
          if (viewMode === 'clay') {
            child.material.color = new THREE.Color(0xd1c7bd);
            if (child.material.map) child.material.map = null;
          } else {
            child.material.color = new THREE.Color(0xffffff);
            child.material.needsUpdate = true;
          }
        }
      });
    }
  }, [viewMode]);

  // Reset Camera to Default Front View
  const resetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(0, 0, 3.2);
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
    setActiveAngle('front');
  };

  // Set Preset Camera Angle
  const setPresetAngle = (angle) => {
    if (!cameraRef.current || !controlsRef.current) return;
    setActiveAngle(angle);

    const dist = 3.2;
    controlsRef.current.target.set(0, 0, 0);

    switch (angle) {
      case 'front':
        cameraRef.current.position.set(0, 0, dist);
        break;
      case 'three_quarter_left':
        cameraRef.current.position.set(dist * Math.sin(Math.PI / 4), 0.2, dist * Math.cos(Math.PI / 4));
        break;
      case 'side_left':
        cameraRef.current.position.set(dist, 0.1, 0);
        break;
      case 'three_quarter_right':
        cameraRef.current.position.set(-dist * Math.sin(Math.PI / 4), 0.2, dist * Math.cos(Math.PI / 4));
        break;
      case 'side_right':
        cameraRef.current.position.set(-dist, 0.1, 0);
        break;
      case 'top':
        cameraRef.current.position.set(0, dist * 0.85, dist * 0.55);
        break;
      default:
        cameraRef.current.position.set(0, 0, dist);
    }
    controlsRef.current.update();
  };

  // Zoom In
  const handleZoomIn = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    const dir = new THREE.Vector3();
    cameraRef.current.getWorldDirection(dir);
    cameraRef.current.position.addScaledVector(dir, 0.45);
    controlsRef.current.update();
  };

  // Zoom Out
  const handleZoomOut = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    const dir = new THREE.Vector3();
    cameraRef.current.getWorldDirection(dir);
    cameraRef.current.position.addScaledVector(dir, -0.45);
    controlsRef.current.update();
  };

  useImperativeHandle(ref, () => ({
    resetCamera,
    setPresetAngle,
    handleZoomIn,
    handleZoomOut,
    toggleWireframe: () => setWireframe((prev) => !prev),
    wireframe,
    activeAngle
  }));

  return (
    <div className={`relative w-full h-full min-h-[540px] sm:min-h-[620px] rounded-3xl overflow-hidden bg-[#0c0c0f] border border-neutral-800 flex flex-col select-none group ${className}`}>
      
      {/* Top Floating Toolbar */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        
        {/* Left Badge: 3D Status & Stats */}
        <div className="pointer-events-auto flex items-center gap-2">
          {modelUrl && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 border border-white/20 text-white text-[11px] font-bold backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Realistic 3D Face</span>
            </div>
          )}

          {stats && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-300 text-[10px] font-medium backdrop-blur-md">
              <span>{stats.vertices?.toLocaleString()} Vertices</span>
              <span>•</span>
              <span>{stats.faces?.toLocaleString()} Triangles</span>
            </div>
          )}
        </div>

        {/* Right Action Buttons */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-black/80 p-1 rounded-2xl border border-white/15 backdrop-blur-md shadow-lg">
          
          {/* Wireframe Toggle */}
          <button
            type="button"
            onClick={() => setWireframe(!wireframe)}
            className={`p-2 rounded-xl text-xs transition-colors cursor-pointer ${
              wireframe 
                ? 'bg-white text-neutral-950 font-bold' 
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
            title="Toggle Wireframe Mesh"
          >
            <Layers size={14} />
          </button>

          {/* Reset Camera View */}
          <button
            type="button"
            onClick={resetCamera}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 text-xs transition-colors cursor-pointer"
            title="Reset Camera View"
          >
            <RotateCcw size={14} />
          </button>

          {/* Zoom In */}
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 text-xs transition-colors cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn size={14} />
          </button>

          {/* Zoom Out */}
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 text-xs transition-colors cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut size={14} />
          </button>
        </div>
      </div>

      {/* Angle Presets Bar */}
      {modelUrl && (
        <div className="absolute top-16 left-3 z-20 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setPresetAngle('front')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase backdrop-blur-md border transition-all cursor-pointer ${
              activeAngle === 'front'
                ? 'bg-white text-black border-white shadow-md'
                : 'bg-black/60 text-neutral-300 border-white/10 hover:border-white/40'
            }`}
          >
            Front (0°)
          </button>
          <button
            type="button"
            onClick={() => setPresetAngle('three_quarter_left')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase backdrop-blur-md border transition-all cursor-pointer ${
              activeAngle === 'three_quarter_left'
                ? 'bg-white text-black border-white shadow-md'
                : 'bg-black/60 text-neutral-300 border-white/10 hover:border-white/40'
            }`}
          >
            3/4 View
          </button>
          <button
            type="button"
            onClick={() => setPresetAngle('side_left')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase backdrop-blur-md border transition-all cursor-pointer ${
              activeAngle === 'side_left'
                ? 'bg-white text-black border-white shadow-md'
                : 'bg-black/60 text-neutral-300 border-white/10 hover:border-white/40'
            }`}
          >
            Profile (90°)
          </button>
          <button
            type="button"
            onClick={() => setPresetAngle('top')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase backdrop-blur-md border transition-all cursor-pointer ${
              activeAngle === 'top'
                ? 'bg-white text-black border-white shadow-md'
                : 'bg-black/60 text-neutral-300 border-white/10 hover:border-white/40'
            }`}
          >
            Top Tilt
          </button>
        </div>
      )}

      {/* Main Three.js Canvas Container */}
      <div 
        ref={mountRef} 
        className="w-full flex-1 h-full cursor-grab active:cursor-grabbing"
      />

      {/* Empty Placeholder State (Before selfie generation) */}
      {!modelUrl && !isGenerating && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-radial from-neutral-900 via-[#0e0e12] to-[#08080a] pointer-events-none">
          <div className="w-20 h-20 rounded-full border border-dashed border-neutral-700 flex items-center justify-center mb-4 text-neutral-500 animate-pulse">
            <Compass size={36} />
          </div>
          <h4 className="text-base font-bold text-white mb-1">
            3D Face Viewport
          </h4>
          <p className="text-xs text-neutral-400 max-w-sm leading-relaxed mb-4">
            Capture a live selfie or upload a portrait to reconstruct your realistic 3D mesh with full orbital rotation.
          </p>
          <div className="flex items-center gap-3 text-[11px] text-neutral-500">
            <span className="flex items-center gap-1">✓ 2,475 Vertices</span>
            <span>•</span>
            <span className="flex items-center gap-1">✓ 4,752 Polygons</span>
            <span>•</span>
            <span className="flex items-center gap-1">✓ GLB Export</span>
          </div>
        </div>
      )}

      {/* AI Reconstruction Generating Loading State */}
      {isGenerating && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center bg-black/85 backdrop-blur-md">
          <div className="relative mb-4 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border-3 border-white/20 border-t-white animate-spin"></div>
            <Sparkles size={24} className="absolute text-white animate-pulse" />
          </div>
          <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white mb-2">
            RECONSTRUCTING 3D FACE...
          </h4>
          <p className="text-xs text-neutral-300 font-light max-w-xs leading-relaxed mb-3">
            {generationProgress || 'Synthesizing anatomical 3D depth, landmark coordinates & PBR facial texture...'}
          </p>
          <div className="w-48 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-neutral-500 via-white to-neutral-500 animate-[shimmer_1.5s_infinite] w-full" />
          </div>
        </div>
      )}

      {/* Bottom Floating Footer: Download & Hint */}
      {modelUrl && !isGenerating && (
        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
          <div className="text-[11px] text-neutral-400 bg-black/70 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md hidden sm:block">
            🖱️ Drag to rotate 360° • Scroll to zoom
          </div>

          <div className="pointer-events-auto ml-auto">
            <button
              type="button"
              onClick={onDownload}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-neutral-200 text-neutral-950 font-bold text-xs tracking-wider uppercase shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Download size={14} />
              <span>Download 3D Model (.glb)</span>
            </button>
          </div>
        </div>
      )}

      {/* Error state */}
      {loadError && (
        <div className="absolute bottom-16 left-4 right-4 z-20 p-3 bg-red-950/90 border border-red-500/30 rounded-xl text-red-200 text-xs flex items-center justify-between">
          <span>{loadError}</span>
          <button
            type="button"
            onClick={resetCamera}
            className="px-2.5 py-1 bg-red-600 rounded-lg text-white font-bold text-[10px]"
          >
            Retry
          </button>
        </div>
      )}
    </div>
  );
});

export default Face3DViewer;
