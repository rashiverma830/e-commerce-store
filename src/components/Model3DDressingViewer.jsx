import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Compass, RotateCcw } from 'lucide-react';

const MODEL_PATHS = {
  female: '/models/female_model.glb',
  male: '/models/male_model.glb'
};

const TOP_TINT_RGB = {
  'top-linen-sand': [214, 196, 165],
  'top-tee-sky': [126, 174, 224],
  'top-knit-camel': [198, 152, 108],
  'top-overshirt-charcoal': [74, 78, 84],
  'top-shirt-onyx': [36, 38, 44],
  'top-shirt-ivory': [242, 238, 230]
};

const JEANS_TINT_RGB = {
  'jeans-indigo': [42, 74, 126],
  'jeans-onyx': [34, 36, 42],
  'jeans-sand': [182, 156, 124],
  'jeans-slate': [88, 98, 112]
};

const DEFAULT_BASE_TOP_RGB = [125, 128, 134];
const DEFAULT_BASE_JEANS_RGB = [68, 72, 78];

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

/**
 * Recolor only the shirt & jeans UV regions of the GLB's _Body atlas texture
 * while keeping face, eyes, hair, skin, hands, and shoes untouched.
 */
function buildDressedBodyTexture(sourceImage, isMale, topRgb, jeansRgb) {
  const w = sourceImage.naturalWidth || sourceImage.width || 1024;
  const h = sourceImage.naturalHeight || sourceImage.height || 1024;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(sourceImage, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  const isSkinTone = (r, g, b) => r > 130 && r - b > 26 && g > 85 && g < r + 5;

  for (let py = 0; py < h; py++) {
    const ny = py / h;
    for (let px = 0; px < w; px++) {
      const nx = px / w;
      const idx = (py * w + px) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      let isTopPixel = false;
      let isJeansPixel = false;

      if (!isMale) {
        // Female atlas (White_F_2_Casual): blue shirt + cool grey jeans
        const isBlueFabric = b > r + 14 && b > 95 && !isSkinTone(r, g, b);

        // Main shirt block + collar + cuffs
        if (
          (nx >= 0.652 && ny >= 0.452 && isBlueFabric) ||
          (nx >= 0.065 && nx <= 0.585 && ny >= 0.365 && ny <= 0.452 && isBlueFabric) ||
          (nx >= 0.04 && nx <= 0.25 && ny >= 0.94 && ny <= 0.996 && isBlueFabric) ||
          (nx >= 0.625 && nx <= 0.84 && ny >= 0.35 && ny <= 0.40 && isBlueFabric)
        ) {
          isTopPixel = true;
        } else if (
          nx >= 0.272 &&
          nx <= 0.665 &&
          ny >= 0.452 &&
          !isSkinTone(r, g, b) &&
          Math.abs(r - b) < 24 &&
          r < 200
        ) {
          isJeansPixel = true;
        }
      } else {
        // Male atlas (White_M_1_Casual): grey shirt + blue denim jeans
        const isNeutralFabric = Math.abs(r - b) < 22 && r < 200 && !isSkinTone(r, g, b);
        const isDenimBlue = b > r + 10 && !isSkinTone(r, g, b);

        if (
          (nx >= 0.686 && ny >= 0.452 && isNeutralFabric) ||
          (nx >= 0.115 && nx <= 0.565 && ny >= 0.392 && ny <= 0.456 && isNeutralFabric) ||
          (nx >= 0.04 && nx <= 0.25 && ny >= 0.89 && ny <= 0.99 && isNeutralFabric) ||
          (nx >= 0.63 && nx <= 0.84 && ny >= 0.325 && ny <= 0.40 && isNeutralFabric)
        ) {
          isTopPixel = true;
        } else if (
          nx >= 0.272 &&
          nx <= 0.688 &&
          ny >= 0.452 &&
          (isDenimBlue || (Math.abs(r - b) < 24 && r < 195 && !isSkinTone(r, g, b)))
        ) {
          isJeansPixel = true;
        }
      }

      if (isTopPixel && topRgb) {
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        // Normalize source fabric brightness around ~0.58 so bright/dark target colors keep natural folds
        const normLum = Math.max(0.22, Math.min(1.22, lum / 0.56));
        data[idx] = clampByte(topRgb[0] * normLum);
        data[idx + 1] = clampByte(topRgb[1] * normLum);
        data[idx + 2] = clampByte(topRgb[2] * normLum);
      } else if (isJeansPixel && jeansRgb) {
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const normLum = Math.max(0.20, Math.min(1.24, lum / 0.46));
        data[idx] = clampByte(jeansRgb[0] * normLum);
        data[idx + 1] = clampByte(jeansRgb[1] * normLum);
        data[idx + 2] = clampByte(jeansRgb[2] * normLum);
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.flipY = false; // glTF UV convention
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Rotate a skeleton bone so its segment points along a desired world-space vector
 */
function alignBoneWorldDirection(bone, childBone, targetWorldDir) {
  if (!bone || !childBone || !bone.parent) return;
  bone.updateWorldMatrix(true, true);
  const pBone = new THREE.Vector3();
  const pChild = new THREE.Vector3();
  bone.getWorldPosition(pBone);
  childBone.getWorldPosition(pChild);

  const currentDir = pChild.sub(pBone).normalize();
  if (currentDir.lengthSq() < 0.0001) return;

  const desiredDir = targetWorldDir.clone().normalize();
  const deltaQuat = new THREE.Quaternion().setFromUnitVectors(currentDir, desiredDir);

  const parentWorldQuat = new THREE.Quaternion();
  bone.parent.getWorldQuaternion(parentWorldQuat);

  const boneWorldQuat = new THREE.Quaternion();
  bone.getWorldQuaternion(boneWorldQuat);

  const newWorldQuat = deltaQuat.multiply(boneWorldQuat);
  bone.quaternion.copy(parentWorldQuat.invert().multiply(newWorldQuat));
  bone.updateMatrixWorld(true);
}

/**
 * Real 3D Human GLB Model & Outfit Dressing Viewer (Three.js + GLTFLoader)
 */
export function Model3DDressingViewer({
  gender = 'female',
  bodyType = 'regular',
  heightCm = 175,
  measurements = null,
  wornTop = null,
  wornBottom = null,
  autoRotate = false,
  className = ''
}) {
  const mountRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const modelRootRef = useRef(null);
  const activeSceneRef = useRef(null);
  const bodyMaterialRef = useRef(null);
  const originalBodyImageRef = useRef(null);
  const baseScaleRef = useRef(new THREE.Vector3(1, 1, 1));
  const baseFootOffsetRef = useRef(0);
  const autoRotateRef = useRef(autoRotate);

  const [isLoadingModel, setIsLoadingModel] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  autoRotateRef.current = autoRotate;

  const isMale = gender === 'male';
  const baseH = isMale ? 178 : 175;
  const baseChest = isMale ? 98 : 86;
  const baseWaist = isMale ? 82 : 68;
  const baseHip = isMale ? 96 : 94;

  const heightScale = Math.max(0.80, Math.min(1.15, (Number(heightCm) || baseH) / baseH));
  const bodyMultiplier =
    bodyType === 'slim'
      ? 0.93
      : bodyType === 'athletic'
        ? 1.01
        : bodyType === 'curvy'
          ? 1.06
          : bodyType === 'muscular'
            ? 1.07
            : bodyType === 'plus'
              ? 1.15
              : 1.0;

  const widthScale = Math.max(
    0.86,
    Math.min(
      1.20,
      (((Number(measurements?.chest) || baseChest) / baseChest +
        (Number(measurements?.hip) || baseHip) / baseHip) /
        2) *
        0.6 +
        bodyMultiplier * 0.4
    )
  );
  const depthScale = Math.max(
    0.86,
    Math.min(1.22, ((Number(measurements?.waist) || baseWaist) / baseWaist) * 0.6 + bodyMultiplier * 0.4)
  );

  // 1. Initialize Three.js Studio Scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 1.04, 3.15);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.92, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 1.9;
    controls.maxDistance = 4.6;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.autoRotateSpeed = 3.2;
    controlsRef.current = controls;

    const onInteract = () => setHasInteracted(true);
    controls.addEventListener('start', onInteract);

    // 3-point fashion studio lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd8d2c9, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.75);
    keyLight.position.set(2.2, 3.6, 3.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf0f5ff, 0.9);
    fillLight.position.set(-2.4, 2.0, 2.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.95);
    rimLight.position.set(0.2, 2.8, -3.0);
    scene.add(rimLight);

    // Runway turntable pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.60, 0.035, 64),
      new THREE.MeshStandardMaterial({ color: 0xe6e4df, roughness: 0.45, metalness: 0.08 })
    );
    pedestal.position.set(0, -0.018, 0);
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.54, 0.555, 64),
      new THREE.MeshBasicMaterial({ color: 0xb0a595, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.001;
    scene.add(ring);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);
    modelRootRef.current = modelRoot;

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.autoRotate = Boolean(autoRotateRef.current);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onInteract);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 2. Load real Female / Male .glb model when gender changes
  useEffect(() => {
    const modelRoot = modelRootRef.current;
    if (!modelRoot) return;

    let cancelled = false;
    setIsLoadingModel(true);
    setLoadError(null);

    // Clear previous model
    while (modelRoot.children.length > 0) {
      const old = modelRoot.children.pop();
      old.traverse?.((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
    }
    activeSceneRef.current = null;
    bodyMaterialRef.current = null;
    originalBodyImageRef.current = null;

    const loader = new GLTFLoader();
    const url = MODEL_PATHS[gender] || MODEL_PATHS.female;

    loader.load(
      url,
      (gltf) => {
        if (cancelled) return;
        const avatar = gltf.scene;

        // Pose arms naturally down at sides instead of T-pose
        const leftArm = avatar.getObjectByName('LeftArm');
        const leftForeArm = avatar.getObjectByName('LeftForeArm');
        const leftHand = avatar.getObjectByName('LeftHand');
        const rightArm = avatar.getObjectByName('RightArm');
        const rightForeArm = avatar.getObjectByName('RightForeArm');
        const rightHand = avatar.getObjectByName('RightHand');

        alignBoneWorldDirection(leftArm, leftForeArm, new THREE.Vector3(0.24, -0.96, 0.04));
        alignBoneWorldDirection(leftForeArm, leftHand, new THREE.Vector3(0.16, -0.96, 0.16));
        alignBoneWorldDirection(rightArm, rightForeArm, new THREE.Vector3(-0.24, -0.96, 0.04));
        alignBoneWorldDirection(rightForeArm, rightHand, new THREE.Vector3(-0.16, -0.96, 0.16));

        avatar.updateMatrixWorld(true);

        // Compute normalized height (~1.75m) & ground feet at y = 0
        const box = new THREE.Box3().setFromObject(avatar);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const targetHeight = 1.75;
        const uniformScale = size.y > 0.01 ? targetHeight / size.y : 1;
        baseScaleRef.current.set(uniformScale, uniformScale, uniformScale);

        avatar.scale.setScalar(uniformScale);
        avatar.updateMatrixWorld(true);

        const scaledBox = new THREE.Box3().setFromObject(avatar);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);

        avatar.position.set(-scaledCenter.x, -scaledBox.min.y, -scaledCenter.z);
        baseFootOffsetRef.current = -scaledBox.min.y;

        // Find _Body material & store original texture image for live garment recoloring
        avatar.traverse((obj) => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((mat) => {
              if (mat && mat.name === '_Body' && mat.map && !originalBodyImageRef.current) {
                bodyMaterialRef.current = mat;
                originalBodyImageRef.current = mat.map.image;
              }
            });
          }
        });

        activeSceneRef.current = avatar;
        modelRoot.add(avatar);
        setIsLoadingModel(false);
      },
      undefined,
      (err) => {
        if (cancelled) return;
        console.error('Failed to load 3D model:', err);
        setLoadError('Unable to load 3D model.');
        setIsLoadingModel(false);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [gender]);

  // 3. Apply biometric height/body proportions whenever measurements or bodyType change
  useEffect(() => {
    const avatar = activeSceneRef.current;
    if (!avatar || isLoadingModel) return;

    const base = baseScaleRef.current;
    avatar.scale.set(base.x * widthScale, base.y * heightScale, base.z * depthScale);
    avatar.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(avatar);
    const center = new THREE.Vector3();
    box.getCenter(center);
    avatar.position.set(
      avatar.position.x - center.x,
      avatar.position.y - box.min.y,
      avatar.position.z - center.z
    );
  }, [isLoadingModel, heightScale, widthScale, depthScale]);

  // 4. Dress the real 3D model's Shirt & Jeans regions whenever wornTop / wornBottom change
  useEffect(() => {
    const mat = bodyMaterialRef.current;
    const origImg = originalBodyImageRef.current;
    if (!mat || !origImg || isLoadingModel) return;

    const topRgb = wornTop ? TOP_TINT_RGB[wornTop.id] || DEFAULT_BASE_TOP_RGB : DEFAULT_BASE_TOP_RGB;
    const jeansRgb = wornBottom
      ? JEANS_TINT_RGB[wornBottom.id] || DEFAULT_BASE_JEANS_RGB
      : DEFAULT_BASE_JEANS_RGB;

    const nextTex = buildDressedBodyTexture(origImg, isMale, topRgb, jeansRgb);
    if (nextTex) {
      const prevMap = mat.map;
      mat.map = nextTex;
      mat.needsUpdate = true;
      if (prevMap && prevMap.isCanvasTexture) {
        prevMap.dispose();
      }
    }
  }, [isLoadingModel, isMale, wornTop, wornBottom]);

  const handleResetView = (e) => {
    e.stopPropagation();
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 1.04, 3.15);
      controlsRef.current.target.set(0, 0.92, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div
      className={`relative w-full h-full min-h-[520px] select-none overflow-hidden cursor-grab active:cursor-grabbing ${className}`}
    >
      <div ref={mountRef} className="w-full h-full min-h-[520px]" />

      {isLoadingModel && (
        <div className="absolute inset-0 bg-neutral-100/80 dark:bg-neutral-900/80 backdrop-blur-xs flex flex-col items-center justify-center z-20 gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-neutral-300 dark:border-neutral-700 border-t-neutral-950 dark:border-t-white animate-spin" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-700 dark:text-neutral-200">
            Loading 3D {gender === 'male' ? 'Male' : 'Female'} Model...
          </span>
        </div>
      )}

      {loadError && !isLoadingModel && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center z-20">
          <p className="text-xs font-medium text-red-600 dark:text-red-400">{loadError}</p>
        </div>
      )}

      {/* Reset Camera Button */}
      <button
        type="button"
        onClick={handleResetView}
        title="Reset 3D Angle"
        className="absolute bottom-4 right-3 z-20 p-2 rounded-full bg-black/75 hover:bg-black text-white border border-white/20 shadow-md transition-all cursor-pointer"
      >
        <RotateCcw size={13} />
      </button>

      {/* Drag Hint */}
      {!isLoadingModel && !hasInteracted && !autoRotate && (
        <div className="absolute bottom-4 inset-x-0 flex justify-center pointer-events-none z-10">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-black/90 backdrop-blur-md border border-neutral-200/80 dark:border-white/20 shadow-sm text-neutral-800 dark:text-neutral-200">
            <Compass size={13} className="animate-spin" style={{ animationDuration: '8s' }} />
            <span className="text-[10.5px] font-semibold uppercase tracking-wider">
              Drag to rotate 3D model 360°
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Model3DDressingViewer;
