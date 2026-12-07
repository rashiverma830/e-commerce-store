import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Compass, RotateCcw } from 'lucide-react';

/**
 * Generate subtle procedural fabric textures (denim twill, linen weave, knit rib, cotton)
 */
function createFabricTexture(kind, hexColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = hexColor;
  ctx.fillRect(0, 0, 256, 256);

  if (kind === 'denim') {
    ctx.strokeStyle = 'rgba(255,255,255,0.065)';
    ctx.lineWidth = 1;
    for (let i = -256; i < 512; i += 4) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 256, 256);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    for (let i = -256; i < 512; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i + 2, 0);
      ctx.lineTo(i + 258, 256);
      ctx.stroke();
    }
  } else if (kind === 'knit') {
    ctx.strokeStyle = 'rgba(0,0,0,0.07)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < 256; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    for (let y = 0; y < 256; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
  } else {
    // Linen / Cotton subtle cross-weave
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    for (let y = 0; y < 256; y += 4) {
      ctx.fillRect(0, y, 256, 1);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.035)';
    for (let x = 0; x < 256; x += 4) {
      ctx.fillRect(x, 0, 1, 256);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generate a 512x512 UV-calibrated high-fashion face texture aligned to u=0.5 (front +Z after -PI/2 rotation)
 */
function createFaceTexture(isMale) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const baseSkin = isMale ? '#d49d7e' : '#e0ab92';
  const shadowSkin = isMale ? '#ba8164' : '#c98e75';
  const highlightSkin = isMale ? '#e2b296' : '#ecc0ab';

  // Base skin fill
  ctx.fillStyle = baseSkin;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle facial highlight (forehead, nose bridge, cheekbones, chin)
  const centerGlow = ctx.createRadialGradient(256, 255, 18, 256, 265, 125);
  centerGlow.addColorStop(0, highlightSkin);
  centerGlow.addColorStop(0.65, baseSkin);
  centerGlow.addColorStop(1, shadowSkin);
  ctx.fillStyle = centerGlow;
  ctx.fillRect(140, 130, 232, 270);

  // Hairline / top scalp shading
  const scalpGrad = ctx.createLinearGradient(0, 0, 0, 165);
  scalpGrad.addColorStop(0, '#1b1817');
  scalpGrad.addColorStop(0.72, '#1b1817');
  scalpGrad.addColorStop(1, 'rgba(27, 24, 23, 0)');
  ctx.fillStyle = scalpGrad;
  ctx.fillRect(0, 0, 512, 165);

  // Soft cheek blush / contour
  const drawCheek = (cx, cy) => {
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 28);
    g.addColorStop(0, isMale ? 'rgba(175, 108, 86, 0.22)' : 'rgba(206, 114, 104, 0.30)');
    g.addColorStop(1, 'rgba(206, 114, 104, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 28, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCheek(208, 285);
  drawCheek(304, 285);

  // Subtle jaw & jawline shadow (and light stubble tone for male)
  const jawGrad = ctx.createLinearGradient(0, 355, 0, 440);
  jawGrad.addColorStop(0, 'rgba(130, 88, 68, 0)');
  jawGrad.addColorStop(0.6, isMale ? 'rgba(92, 68, 56, 0.22)' : 'rgba(155, 105, 88, 0.14)');
  jawGrad.addColorStop(1, shadowSkin);
  ctx.fillStyle = jawGrad;
  ctx.fillRect(150, 355, 212, 95);

  // Eyebrows
  ctx.strokeStyle = '#231c19';
  ctx.lineCap = 'round';
  ctx.lineWidth = isMale ? 5.5 : 3.8;
  // Left brow
  ctx.beginPath();
  ctx.moveTo(212, 224);
  ctx.quadraticCurveTo(228, isMale ? 216 : 212, 244, 221);
  ctx.stroke();
  // Right brow
  ctx.beginPath();
  ctx.moveTo(300, 224);
  ctx.quadraticCurveTo(284, isMale ? 216 : 212, 268, 221);
  ctx.stroke();

  // Eye socket soft crease
  ctx.strokeStyle = 'rgba(120, 74, 56, 0.35)';
  ctx.lineWidth = 1.6;
  [228, 284].forEach((ex) => {
    ctx.beginPath();
    ctx.ellipse(ex, 241, 14, 6, 0, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  });

  // Eyes (Almond Sclera + Iris + Pupil + Catchlight + Lash line)
  const drawEye = (ex, ey, isLeft) => {
    // Sclera (almond)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ex - 13, ey);
    ctx.quadraticCurveTo(ex, ey - 8.5, ex + 13, ey);
    ctx.quadraticCurveTo(ex, ey + 7.5, ex - 13, ey);
    ctx.closePath();
    ctx.fillStyle = '#f8f6f2';
    ctx.fill();
    ctx.clip();

    // Iris
    const irisGrad = ctx.createRadialGradient(ex, ey, 1.5, ex, ey, 6.2);
    irisGrad.addColorStop(0, '#5a3d28');
    irisGrad.addColorStop(0.75, '#3b2516');
    irisGrad.addColorStop(1, '#1d120b');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(ex, ey, 6.2, 0, Math.PI * 2);
    ctx.fill();

    // Pupil
    ctx.fillStyle = '#0c0a09';
    ctx.beginPath();
    ctx.arc(ex, ey, 2.7, 0, Math.PI * 2);
    ctx.fill();

    // Specular catchlight
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.beginPath();
    ctx.arc(ex - 1.8, ey - 1.8, 1.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Upper lash / eyeliner
    ctx.strokeStyle = '#181414';
    ctx.lineWidth = isMale ? 2.2 : 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - 13.5, ey + 0.5);
    ctx.quadraticCurveTo(ex, ey - 8.8, ex + 13.5, ey + 0.5);
    if (!isMale) {
      // Subtle editorial lash flick
      const wingX = isLeft ? ex - 16 : ex + 16;
      ctx.lineTo(wingX, ey - 1.5);
    }
    ctx.stroke();

    // Soft lower lash contour
    ctx.strokeStyle = 'rgba(65, 42, 34, 0.35)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(ex - 11, ey + 1.5);
    ctx.quadraticCurveTo(ex, ey + 7.2, ex + 11, ey + 1.5);
    ctx.stroke();
  };

  drawEye(228, 245, true);
  drawEye(284, 245, false);

  // Subtle nose bridge shading
  ctx.strokeStyle = 'rgba(135, 86, 65, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(249, 252);
  ctx.lineTo(247, 290);
  ctx.moveTo(263, 252);
  ctx.lineTo(265, 290);
  ctx.stroke();

  // Philtrum & natural lip base tint
  ctx.fillStyle = isMale ? '#b27060' : '#be6963';
  ctx.beginPath();
  ctx.moveTo(237, 336);
  ctx.quadraticCurveTo(249, 329, 256, 332);
  ctx.quadraticCurveTo(263, 329, 275, 336);
  ctx.quadraticCurveTo(256, 348, 237, 336);
  ctx.closePath();
  ctx.fill();

  // Lip parting line
  ctx.strokeStyle = 'rgba(85, 36, 34, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(238, 336.5);
  ctx.quadraticCurveTo(256, 338, 274, 336.5);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const TOP_STYLE_MAP = {
  'top-linen-sand': { color: '#cbbba0', kind: 'linen', sleeves: 'long', collar: 'shirt', buttons: true, pockets: true },
  'top-tee-sky': { color: '#8ab1d8', kind: 'cotton', sleeves: 'short', collar: 'crew', buttons: false, pockets: false },
  'top-knit-camel': { color: '#c49e76', kind: 'knit', sleeves: 'long', collar: 'crew', buttons: false, pockets: false },
  'top-overshirt-charcoal': { color: '#45484c', kind: 'linen', sleeves: 'long', collar: 'shirt', buttons: true, pockets: true },
  'top-shirt-onyx': { color: '#1f2024', kind: 'linen', sleeves: 'long', collar: 'shirt', buttons: true, pockets: false },
  'top-shirt-ivory': { color: '#eeeae2', kind: 'linen', sleeves: 'long', collar: 'shirt', buttons: true, pockets: false }
};

const JEANS_STYLE_MAP = {
  'jeans-indigo': { color: '#27426b', kind: 'denim', fit: 'straight' },
  'jeans-onyx': { color: '#1c1d21', kind: 'denim', fit: 'slim' },
  'jeans-sand': { color: '#a89074', kind: 'linen', fit: 'wide' },
  'jeans-slate': { color: '#515964', kind: 'denim', fit: 'straight' }
};

/**
 * Compute smooth sculpted torso radius curve for Female / Male models
 */
function buildTorsoSplinePoints(isMale, chestScale, waistScale, hipScale, offset = 0) {
  const raw = isMale
    ? [
        [0.145 * hipScale, 0.80],
        [0.152 * hipScale, 0.88],
        [0.138 * waistScale, 0.99],
        [0.144 * waistScale, 1.09],
        [0.168 * chestScale, 1.24],
        [0.180 * chestScale, 1.34],
        [0.120, 1.40],
        [0.058, 1.43]
      ]
    : [
        [0.155 * hipScale, 0.80],
        [0.164 * hipScale, 0.88],
        [0.118 * waistScale, 1.03],
        [0.125 * waistScale, 1.11],
        [0.152 * chestScale, 1.24],
        [0.150 * chestScale, 1.34],
        [0.105, 1.40],
        [0.052, 1.43]
      ];

  const curve = new THREE.SplineCurve(raw.map(([r, y]) => new THREE.Vector2(r + offset, y)));
  return curve.getPoints(36);
}

/**
 * Real 3D Fashion Model & Layered Outfit Configurator (Three.js)
 * Renders a proportioned 3D model that genuinely wears selected Tops and Jeans
 * wrapped around its torso, arms, hips, and legs, and rotates 360°.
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
  const mannequinRootRef = useRef(null);
  const autoRotateRef = useRef(autoRotate);
  const [hasInteracted, setHasInteracted] = useState(false);

  autoRotateRef.current = autoRotate;

  // Compute body scaling ratios from user inputs
  const isMale = gender === 'male';
  const baseH = isMale ? 178 : 175;
  const baseChest = isMale ? 98 : 86;
  const baseWaist = isMale ? 82 : 68;
  const baseHip = isMale ? 96 : 94;

  const heightScale = Math.max(0.78, Math.min(1.16, (Number(heightCm) || baseH) / baseH));
  const bodyMultiplier =
    bodyType === 'slim'
      ? 0.92
      : bodyType === 'athletic'
        ? 1.02
        : bodyType === 'curvy'
          ? 1.06
          : bodyType === 'muscular'
            ? 1.08
            : bodyType === 'plus'
              ? 1.16
              : 1.0;

  const chestScale = Math.max(
    0.84,
    Math.min(1.24, (((Number(measurements?.chest) || baseChest) / baseChest) * 0.65 + bodyMultiplier * 0.35))
  );
  const waistScale = Math.max(
    0.82,
    Math.min(1.28, (((Number(measurements?.waist) || baseWaist) / baseWaist) * 0.65 + bodyMultiplier * 0.35))
  );
  const hipScale = Math.max(
    0.84,
    Math.min(1.26, (((Number(measurements?.hip) || baseHip) / baseHip) * 0.65 + bodyMultiplier * 0.35))
  );

  // Initialize Three.js Scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    camera.position.set(0, 1.02, 3.05);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.90, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 4.5;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.autoRotateSpeed = 3.2;
    controlsRef.current = controls;

    const onInteract = () => setHasInteracted(true);
    controls.addEventListener('start', onInteract);

    // Studio 3-point lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd4cfc7, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.85);
    keyLight.position.set(2.4, 3.8, 3.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef4ff, 0.85);
    fillLight.position.set(-2.5, 2.2, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.95);
    rimLight.position.set(0.2, 2.8, -2.8);
    scene.add(rimLight);

    // Luxury Runway Pedestal Disc
    const pedestalGeo = new THREE.CylinderGeometry(0.56, 0.60, 0.035, 64);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0xe6e4df,
      roughness: 0.45,
      metalness: 0.08
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.set(0, -0.018, 0);
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const ringGeo = new THREE.RingGeometry(0.54, 0.555, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xb0a595, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.001;
    scene.add(ring);

    // Root Group for Mannequin + Clothes
    const mannequinRoot = new THREE.Group();
    scene.add(mannequinRoot);
    mannequinRootRef.current = mannequinRoot;

    // ResizeObserver for crisp responsive sizing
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

  // Rebuild 3D Model + Layered Top + Layered Jeans whenever model specs or clothes change
  useEffect(() => {
    const root = mannequinRootRef.current;
    if (!root) return;

    // Dispose previous meshes/materials/textures cleanly
    while (root.children.length > 0) {
      const child = root.children.pop();
      child.traverse?.((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
    }

    const avatarGroup = new THREE.Group();
    avatarGroup.scale.set(1, heightScale, 1);

    // Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: isMale ? '#d2a283' : '#dcaea0',
      roughness: 0.56,
      metalness: 0.03
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: '#1b1a1d',
      roughness: 0.65,
      metalness: 0.08
    });
    const baseGarmentMat = new THREE.MeshStandardMaterial({
      color: '#5c6066',
      roughness: 0.78,
      metalness: 0.02
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: '#202124',
      roughness: 0.42,
      metalness: 0.1
    });
    const soleMat = new THREE.MeshStandardMaterial({
      color: '#e5e5e5',
      roughness: 0.6
    });

    // 1. Sculpted Head, Realistic Face Features & Layered Hair
    const headRadius = isMale ? 0.102 : 0.095;
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.57, 0.01);

    const faceTex = createFaceTexture(isMale);
    const headMat = new THREE.MeshStandardMaterial({
      map: faceTex,
      roughness: 0.50,
      metalness: 0.02
    });
    const head = new THREE.Mesh(new THREE.SphereGeometry(headRadius, 48, 48), headMat);
    head.scale.set(0.88, 1.12, 0.94);
    head.rotation.y = -Math.PI / 2; // Align UV center u=0.5 directly toward +Z camera
    head.castShadow = true;
    headGroup.add(head);

    // 3D Sculpted Nose Bridge & Tip
    const noseBridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.0085, 0.026, 8, 14), skinMat);
    noseBridge.position.set(0, -0.005, headRadius * 0.95);
    noseBridge.rotation.x = -0.26;
    noseBridge.castShadow = true;
    headGroup.add(noseBridge);

    const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.0105, 16, 16), skinMat);
    noseTip.scale.set(1.15, 0.85, 1.0);
    noseTip.position.set(0, -0.021, headRadius * 1.02);
    headGroup.add(noseTip);

    // 3D Sculpted Lips
    const lipMat = new THREE.MeshStandardMaterial({
      color: isMale ? '#b27060' : '#be6963',
      roughness: isMale ? 0.58 : 0.42,
      metalness: 0.04
    });
    const upperLip = new THREE.Mesh(new THREE.CapsuleGeometry(0.0052, 0.022, 8, 14), lipMat);
    upperLip.rotation.z = Math.PI / 2;
    upperLip.scale.set(1, 1, 0.72);
    upperLip.position.set(0, -0.046, headRadius * 0.89);
    headGroup.add(upperLip);

    const lowerLip = new THREE.Mesh(new THREE.CapsuleGeometry(0.0058, 0.019, 8, 14), lipMat);
    lowerLip.rotation.z = Math.PI / 2;
    lowerLip.scale.set(1, 1, 0.78);
    lowerLip.position.set(0, -0.053, headRadius * 0.875);
    headGroup.add(lowerLip);

    // Subtle 3D Glossy Eye Cornea Highlights
    const corneaMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.18,
      roughness: 0.04,
      clearcoat: 1.0
    });
    [-0.029, 0.029].forEach((ex) => {
      const cornea = new THREE.Mesh(new THREE.SphereGeometry(0.009, 14, 14), corneaMat);
      cornea.scale.set(1.15, 0.85, 0.55);
      cornea.position.set(ex, 0.012, headRadius * 0.905);
      headGroup.add(cornea);
    });

    // 3D Sculpted Ears
    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.014, 14, 14), skinMat);
      ear.scale.set(0.42, 1.15, 0.65);
      ear.position.set(side * headRadius * 0.87, -0.005, -0.004);
      headGroup.add(ear);
    });

    // Sculpted Hair Crown & Framing Strands
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(headRadius * 1.055, 36, 36, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCap.scale.set(0.92, 1.12, 0.98);
    hairCap.position.set(0, 0.01, -0.008);
    hairCap.rotation.x = -0.24;
    headGroup.add(hairCap);

    if (!isMale) {
      // Shoulder-length back hair + face-framing side locks for Female model
      const backHair = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.106, 0.25, 28), hairMat);
      backHair.scale.set(1.04, 1, 0.68);
      backHair.position.set(0, -0.10, -0.048);
      backHair.castShadow = true;
      headGroup.add(backHair);

      [-1, 1].forEach((side) => {
        const sideLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.020, 0.16, 10, 14), hairMat);
        sideLock.position.set(side * 0.082, -0.055, -0.005);
        sideLock.rotation.z = side * -0.10;
        sideLock.castShadow = true;
        headGroup.add(sideLock);
      });
    } else {
      // Textured male top hair volume + side taper
      const topWave = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 20), hairMat);
      topWave.scale.set(1.05, 0.55, 1.25);
      topWave.position.set(0, 0.095, 0.006);
      headGroup.add(topWave);
    }

    avatarGroup.add(headGroup);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, 0.12, 24), skinMat);
    neck.position.set(0, 1.45, 0);
    neck.castShadow = true;
    avatarGroup.add(neck);

    // 2. Sculpted Torso + Pelvis (LatheGeometry with human oval depth scale)
    const torsoPoints = buildTorsoSplinePoints(isMale, chestScale, waistScale, hipScale, 0);
    const torsoGeo = new THREE.LatheGeometry(torsoPoints, 36);
    const torsoMesh = new THREE.Mesh(torsoGeo, skinMat);
    torsoMesh.scale.set(1, 1, 0.68);
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    avatarGroup.add(torsoMesh);

    // 3. Arms & Hands (exact transforms reused for sleeves!)
    const shoulderX = (isMale ? 0.195 : 0.165) * chestScale;
    const armRadius = (isMale ? 0.046 : 0.039) * Math.max(0.9, chestScale * 0.96);
    const armConfigs = [-1, 1].map((side) => {
      const shoulderPos = new THREE.Vector3(side * shoulderX, 1.34, 0);
      const wristPos = new THREE.Vector3(side * (shoulderX + (isMale ? 0.065 : 0.055)), 0.78, 0.015);
      const dir = new THREE.Vector3().subVectors(wristPos, shoulderPos);
      const length = dir.length();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.clone().normalize());
      return { side, shoulderPos, wristPos, length, quat };
    });

    armConfigs.forEach(({ shoulderPos, wristPos, length, quat }) => {
      const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(armRadius * 1.05, 20, 20), skinMat);
      shoulderCap.position.copy(shoulderPos);
      shoulderCap.castShadow = true;
      avatarGroup.add(shoulderCap);

      const armGroup = new THREE.Group();
      armGroup.position.copy(shoulderPos);
      armGroup.quaternion.copy(quat);

      const armCyl = new THREE.Mesh(new THREE.CylinderGeometry(armRadius, armRadius * 0.76, length, 24), skinMat);
      armCyl.position.y = -length / 2;
      armCyl.castShadow = true;
      armGroup.add(armCyl);
      avatarGroup.add(armGroup);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(armRadius * 0.78, 16, 16), skinMat);
      hand.scale.set(0.85, 1.35, 0.65);
      hand.position.copy(wristPos).add(new THREE.Vector3(0, -0.025, 0.005));
      hand.castShadow = true;
      avatarGroup.add(hand);
    });

    // 4. Legs & Shoes (exact transforms reused for Jeans pant legs!)
    const hipX = (isMale ? 0.088 : 0.086) * hipScale;
    const legTopRadius = (isMale ? 0.076 : 0.073) * hipScale;
    const legAnkleRadius = isMale ? 0.042 : 0.038;
    const legConfigs = [-1, 1].map((side) => {
      const hipPos = new THREE.Vector3(side * hipX, 0.84, 0);
      const anklePos = new THREE.Vector3(side * (isMale ? 0.095 : 0.082), 0.075, 0);
      const dir = new THREE.Vector3().subVectors(anklePos, hipPos);
      const length = dir.length();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.clone().normalize());
      return { side, hipPos, anklePos, length, quat };
    });

    legConfigs.forEach(({ hipPos, anklePos, length, quat }) => {
      const legGroup = new THREE.Group();
      legGroup.position.copy(hipPos);
      legGroup.quaternion.copy(quat);

      const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(legTopRadius, legAnkleRadius, length, 28), skinMat);
      legMesh.position.y = -length / 2;
      legMesh.castShadow = true;
      legMesh.receiveShadow = true;
      legGroup.add(legMesh);
      avatarGroup.add(legGroup);

      // Shoe + Sole
      const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.095, 10, 16), shoeMat);
      shoe.rotation.x = Math.PI / 2;
      shoe.scale.set(1.0, 1.0, 0.78);
      shoe.position.set(anklePos.x, 0.038, 0.045);
      shoe.castShadow = true;
      avatarGroup.add(shoe);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.016, 0.185), soleMat);
      sole.position.set(anklePos.x, 0.009, 0.045);
      sole.castShadow = true;
      avatarGroup.add(sole);
    });

    // 5. Base Athletic Shorts (if no Jeans worn) OR Worn 3D Jeans / Trousers
    if (!wornBottom) {
      const shortsPelvisPts = buildTorsoSplinePoints(isMale, chestScale, waistScale, hipScale, 0.008).filter(
        (p) => p.y >= 0.79 && p.y <= (isMale ? 1.01 : 1.04)
      );
      if (shortsPelvisPts.length >= 2) {
        const pelvisShorts = new THREE.Mesh(new THREE.LatheGeometry(shortsPelvisPts, 36), baseGarmentMat);
        pelvisShorts.scale.set(1, 1, 0.69);
        pelvisShorts.castShadow = true;
        avatarGroup.add(pelvisShorts);
      }

      legConfigs.forEach(({ hipPos, quat }) => {
        const shortGroup = new THREE.Group();
        shortGroup.position.copy(hipPos);
        shortGroup.quaternion.copy(quat);
        const shortMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(legTopRadius + 0.007, legTopRadius * 0.90, 0.21, 28),
          baseGarmentMat
        );
        shortMesh.position.y = -0.095;
        shortMesh.castShadow = true;
        shortGroup.add(shortMesh);
        avatarGroup.add(shortGroup);
      });
    } else {
      const jStyle = JEANS_STYLE_MAP[wornBottom.id] || { color: '#27426b', kind: 'denim', fit: 'straight' };
      const jTex = createFabricTexture(jStyle.kind, jStyle.color);
      const jeansMat = new THREE.MeshStandardMaterial({
        color: jStyle.color,
        map: jTex,
        roughness: jStyle.kind === 'denim' ? 0.86 : 0.72,
        metalness: 0.04
      });

      // Jeans Waistband + Hip Pelvis Shell
      const jeansPelvisPts = buildTorsoSplinePoints(isMale, chestScale, waistScale, hipScale, 0.014).filter(
        (p) => p.y >= 0.79 && p.y <= (isMale ? 1.02 : 1.06)
      );
      if (jeansPelvisPts.length >= 2) {
        const jeansPelvis = new THREE.Mesh(new THREE.LatheGeometry(jeansPelvisPts, 36), jeansMat);
        jeansPelvis.scale.set(1, 1, 0.70);
        jeansPelvis.castShadow = true;
        jeansPelvis.receiveShadow = true;
        avatarGroup.add(jeansPelvis);
      }

      // Waistband Button
      const btnMat = new THREE.MeshStandardMaterial({ color: '#c8b48a', metalness: 0.7, roughness: 0.3 });
      const waistBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.008, 16), btnMat);
      waistBtn.rotation.x = Math.PI / 2;
      waistBtn.position.set(0, isMale ? 1.00 : 1.03, (isMale ? 0.138 : 0.118) * waistScale * 0.70 + 0.013);
      avatarGroup.add(waistBtn);

      // Two 3D Pant Legs wrapping left & right legs down to shoes
      const hemMult = jStyle.fit === 'wide' ? 1.65 : jStyle.fit === 'slim' ? 1.25 : 1.48;
      legConfigs.forEach(({ hipPos, length, quat }) => {
        const pantGroup = new THREE.Group();
        pantGroup.position.copy(hipPos);
        pantGroup.quaternion.copy(quat);

        const pantLeg = new THREE.Mesh(
          new THREE.CylinderGeometry(legTopRadius + 0.015, legAnkleRadius * hemMult + 0.012, length - 0.01, 28),
          jeansMat
        );
        pantLeg.position.y = -(length - 0.01) / 2;
        pantLeg.castShadow = true;
        pantLeg.receiveShadow = true;
        pantGroup.add(pantLeg);
        avatarGroup.add(pantGroup);
      });
    }

    // 6. Base Athletic Top (if no Top worn) OR Worn 3D Top (draped cleanly OVER Jeans waistband!)
    if (!wornTop) {
      const baseTopMinY = isMale ? 0.99 : 1.12;
      const baseTopPts = buildTorsoSplinePoints(isMale, chestScale, waistScale, hipScale, 0.008).filter(
        (p) => p.y >= baseTopMinY && p.y <= 1.38
      );
      if (baseTopPts.length >= 2) {
        const baseTop = new THREE.Mesh(new THREE.LatheGeometry(baseTopPts, 36), baseGarmentMat);
        baseTop.scale.set(1, 1, 0.69);
        baseTop.castShadow = true;
        avatarGroup.add(baseTop);
      }

      if (!isMale) {
        armConfigs.forEach(({ shoulderPos, quat }) => {
          const capGroup = new THREE.Group();
          capGroup.position.copy(shoulderPos);
          capGroup.quaternion.copy(quat);
          const capSleeve = new THREE.Mesh(
            new THREE.CylinderGeometry(armRadius + 0.006, armRadius * 0.96, 0.13, 24),
            baseGarmentMat
          );
          capSleeve.position.y = -0.05;
          capGroup.add(capSleeve);
          avatarGroup.add(capGroup);
        });
      }
    } else {
      const tStyle = TOP_STYLE_MAP[wornTop.id] || {
        color: '#cbbba0',
        kind: 'linen',
        sleeves: 'long',
        collar: 'shirt',
        buttons: true,
        pockets: false
      };
      const tTex = createFabricTexture(tStyle.kind, tStyle.color);
      const topMat = new THREE.MeshStandardMaterial({
        color: tStyle.color,
        map: tTex,
        roughness: tStyle.kind === 'knit' ? 0.90 : 0.74,
        metalness: 0.03
      });

      // Top Torso Shell draping over jeans waistband
      const topPts = buildTorsoSplinePoints(isMale, chestScale, waistScale, hipScale, 0.024).filter(
        (p) => p.y >= 0.93 && p.y <= 1.395
      );
      if (topPts.length >= 2) {
        const topTorso = new THREE.Mesh(new THREE.LatheGeometry(topPts, 36), topMat);
        topTorso.scale.set(1, 1, 0.72);
        topTorso.castShadow = true;
        topTorso.receiveShadow = true;
        avatarGroup.add(topTorso);
      }

      // Shoulder Yoke Blend + Collar
      const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.016, 14, 28), topMat);
      collarRing.rotation.x = Math.PI / 2;
      collarRing.position.set(0, 1.395, 0.006);
      avatarGroup.add(collarRing);

      if (tStyle.collar === 'shirt') {
        const collarStand = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.075, 0.036, 24, 1, true), topMat);
        collarStand.position.set(0, 1.408, 0.004);
        avatarGroup.add(collarStand);
      }

      // Front Button Placket for Shirts / Overshirts
      if (tStyle.buttons) {
        const btnColor = tStyle.color === '#1f2024' ? '#4a4d52' : '#d7cbb5';
        const btnMat = new THREE.MeshStandardMaterial({ color: btnColor, roughness: 0.35, metalness: 0.25 });
        [1.32, 1.24, 1.16, 1.08, 1.00].forEach((by) => {
          const interpR = by > 1.2 ? 0.162 * chestScale : 0.132 * waistScale;
          const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.005, 12), btnMat);
          btn.rotation.x = Math.PI / 2;
          btn.position.set(0, by, (interpR + 0.025) * 0.72);
          avatarGroup.add(btn);
        });
      }

      // Chest Pockets for Utility Overshirt / Linen Shirt
      if (tStyle.pockets) {
        const pocketMat = new THREE.MeshStandardMaterial({
          color: tStyle.color,
          map: tTex,
          roughness: 0.8
        });
        const zPocket = (0.155 * chestScale + 0.025) * 0.72;
        [-0.065, 0.065].forEach((px) => {
          const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.048, 0.008), pocketMat);
          pocket.position.set(px, 1.255, zPocket);
          pocket.rotation.y = px < 0 ? -0.22 : 0.22;
          avatarGroup.add(pocket);
        });
      }

      // Sleeves wrapped directly onto Left & Right arms!
      armConfigs.forEach(({ shoulderPos, length, quat }) => {
        const sleeveGroup = new THREE.Group();
        sleeveGroup.position.copy(shoulderPos);
        sleeveGroup.quaternion.copy(quat);

        const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(armRadius + 0.017, 20, 20), topMat);
        shoulderCap.castShadow = true;
        avatarGroup.add(
          (() => {
            shoulderCap.position.copy(shoulderPos);
            return shoulderCap;
          })()
        );

        const isShort = tStyle.sleeves === 'short';
        const sleeveLen = isShort ? length * 0.36 : length * 0.90;
        const endRadius = isShort ? armRadius + 0.015 : armRadius * 0.84 + 0.015;

        const sleeveMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(armRadius + 0.017, endRadius, sleeveLen, 24),
          topMat
        );
        sleeveMesh.position.y = -sleeveLen / 2;
        sleeveMesh.castShadow = true;
        sleeveGroup.add(sleeveMesh);
        avatarGroup.add(sleeveGroup);
      });
    }

    root.add(avatarGroup);
  }, [gender, isMale, heightScale, chestScale, waistScale, hipScale, wornTop, wornBottom]);

  const handleResetView = (e) => {
    e.stopPropagation();
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 1.02, 3.05);
      controlsRef.current.target.set(0, 0.90, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div
      className={`relative w-full h-full min-h-[520px] select-none overflow-hidden cursor-grab active:cursor-grabbing ${className}`}
    >
      <div ref={mountRef} className="w-full h-full min-h-[520px]" />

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
      {!hasInteracted && !autoRotate && (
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
