import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Compass, Sun, Moon, RotateCw, Eye } from 'lucide-react';

const CAMERA_PRESETS = {
  aerial: { pos: [11, 7.5, 11], target: [0, 1.2, 0], label: 'Aerial' },
  cantilever: { pos: [7.5, 2.8, 9.5], target: [0.5, 1.8, 0], label: 'Cantilever' },
  courtyard: { pos: [-8.5, 3.4, 8.2], target: [0, 1.1, 0], label: 'Courtyard' },
  horizon: { pos: [0.5, 2.2, 13.5], target: [0, 1.6, 0], label: 'Horizon' },
};

export default function ThreeArchitectScene({ className = '', theme = 'light' }) {
  const mountRef = useRef(null);
  const [preset, setPreset] = useState('aerial');
  const [mood, setMood] = useState(theme === 'light' ? 'golden' : 'midnight');
  const [autoRotate, setAutoRotate] = useState(true);

  const isLight = theme === 'light';

  const sceneStateRef = useRef({
    cameraTargetPos: new THREE.Vector3(11, 7.5, 11),
    controlsTarget: new THREE.Vector3(0, 1.2, 0),
    isTransitioning: false,
    autoRotate: true,
    mood: theme === 'light' ? 'golden' : 'midnight',
    theme,
  });

  useEffect(() => {
    sceneStateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    sceneStateRef.current.mood = mood;
  }, [mood]);

  useEffect(() => {
    sceneStateRef.current.theme = theme;
    setMood(theme === 'light' ? 'golden' : 'midnight');
  }, [theme]);

  const handlePreset = (key) => {
    setPreset(key);
    const cfg = CAMERA_PRESETS[key];
    sceneStateRef.current.cameraTargetPos.set(...cfg.pos);
    sceneStateRef.current.controlsTarget.set(...cfg.target);
    sceneStateRef.current.isTransitioning = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const lightFogColor = new THREE.Color(0xf4f0e8);
    const darkFogColor = new THREE.Color(0x0b0c0e);
    scene.fog = new THREE.FogExp2(
      sceneStateRef.current.theme === 'light' ? 0xf4f0e8 : 0x0b0c0e,
      0.018
    );

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(11, 7.5, 11);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 7;
    controls.maxDistance = 22;
    controls.maxPolarAngle = Math.PI / 2.08;
    controls.target.set(0, 1.2, 0);

    const onControlStart = () => {
      sceneStateRef.current.isTransitioning = false;
    };
    controls.addEventListener('start', onControlStart);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xfff6ea, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffdfad, 2.4);
    keyLight.position.set(12, 16, 10);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 45;
    const d = 12;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.75);
    rimLight.position.set(-10, 8, -10);
    scene.add(rimLight);

    const interiorGlow = new THREE.PointLight(0xffb454, 4.2, 14, 1.6);
    interiorGlow.position.set(0.6, 2.8, 0.2);
    scene.add(interiorGlow);

    // Materials
    const travertineMat = new THREE.MeshStandardMaterial({
      color: 0xeae3d5,
      roughness: 0.52,
      metalness: 0.05,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x22252c,
      roughness: 0.42,
      metalness: 0.25,
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xb6914d,
      roughness: 0.26,
      metalness: 0.82,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.36,
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.45,
      reflectivity: 0.9,
    });
    const warmCeilingMat = new THREE.MeshStandardMaterial({
      color: 0xfde6c4,
      emissive: 0xffa94d,
      emissiveIntensity: 0.45,
      roughness: 0.6,
    });
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      roughness: 0.12,
      metalness: 0.6,
      transparent: true,
      opacity: 0.82,
    });

    const villaGroup = new THREE.Group();
    scene.add(villaGroup);

    const ground = new THREE.Mesh(new THREE.BoxGeometry(16, 0.4, 13), darkStoneMat);
    ground.position.set(0, -0.2, 0);
    ground.receiveShadow = true;
    villaGroup.add(ground);

    const deck = new THREE.Mesh(new THREE.BoxGeometry(12.5, 0.35, 9.6), travertineMat);
    deck.position.set(-0.4, 0.18, -0.3);
    deck.receiveShadow = true;
    deck.castShadow = true;
    villaGroup.add(deck);

    for (let i = 0; i < 3; i++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 1.1), travertineMat);
      step.position.set(-4.5, 0.07 + i * 0.11, 4.9 - i * 0.65);
      step.receiveShadow = true;
      step.castShadow = true;
      villaGroup.add(step);
    }

    const poolBasin = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.25, 3.2), darkStoneMat);
    poolBasin.position.set(2.0, 0.25, 3.3);
    poolBasin.receiveShadow = true;
    villaGroup.add(poolBasin);

    const waterPlane = new THREE.Mesh(new THREE.PlaneGeometry(7.3, 2.95, 24, 12), waterMat);
    waterPlane.rotation.x = -Math.PI / 2;
    waterPlane.position.set(2.0, 0.39, 3.3);
    villaGroup.add(waterPlane);

    const lowerCore = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.2, 3.2), darkStoneMat);
    lowerCore.position.set(-2.2, 1.45, -1.8);
    lowerCore.castShadow = true;
    lowerCore.receiveShadow = true;
    villaGroup.add(lowerCore);

    const lowerGlass = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.1, 3.8), glassMat);
    lowerGlass.position.set(1.2, 1.4, -0.8);
    villaGroup.add(lowerGlass);

    const innerHearth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.05, 0.5), travertineMat);
    innerHearth.position.set(0.2, 1.38, -0.9);
    innerHearth.castShadow = true;
    villaGroup.add(innerHearth);

    const midSlab = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.28, 5.4), travertineMat);
    midSlab.position.set(0.4, 2.55, -0.6);
    midSlab.castShadow = true;
    midSlab.receiveShadow = true;
    villaGroup.add(midSlab);

    const midTrim = new THREE.Mesh(new THREE.BoxGeometry(11.26, 0.08, 5.46), bronzeMat);
    midTrim.position.set(0.4, 2.55, -0.6);
    villaGroup.add(midTrim);

    const upperCore = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.0, 3.4), travertineMat);
    upperCore.position.set(-2.4, 3.68, -1.0);
    upperCore.castShadow = true;
    upperCore.receiveShadow = true;
    villaGroup.add(upperCore);

    const upperGlass = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.92, 4.0), glassMat);
    upperGlass.position.set(2.4, 3.64, -0.2);
    villaGroup.add(upperGlass);

    const upperCeiling = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.08, 3.8), warmCeilingMat);
    upperCeiling.position.set(2.4, 4.56, -0.2);
    villaGroup.add(upperCeiling);

    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.26, 5.6), darkStoneMat);
    roofSlab.position.set(0.8, 4.72, -0.4);
    roofSlab.castShadow = true;
    roofSlab.receiveShadow = true;
    villaGroup.add(roofSlab);

    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(12.26, 0.07, 5.66), bronzeMat);
    roofTrim.position.set(0.8, 4.72, -0.4);
    villaGroup.add(roofTrim);

    [-4.6, -2.2, 0.2, 2.6, 5.0].forEach((x) => {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.15, 0.35), bronzeMat);
      fin.position.set(x, 1.45, 1.75);
      fin.castShadow = true;
      villaGroup.add(fin);
    });

    const horizonRing = new THREE.Mesh(
      new THREE.TorusGeometry(8.8, 0.025, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0xb6914d, transparent: true, opacity: 0.32 })
    );
    horizonRing.rotation.x = Math.PI / 2;
    horizonRing.position.y = 0.05;
    scene.add(horizonRing);

    const particleCount = 140;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 24;
      pPositions[i * 3 + 1] = Math.random() * 8 + 0.3;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xc9a96e,
      size: 0.075,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      particles.rotation.y = elapsed * 0.03;
      horizonRing.rotation.z = elapsed * 0.05;
      waterPlane.position.y = 0.39 + Math.sin(elapsed * 1.6) * 0.012;

      const isMidnight = sceneStateRef.current.mood === 'midnight';
      const targetFog = sceneStateRef.current.theme === 'light' ? lightFogColor : darkFogColor;
      scene.fog.color.lerp(targetFog, 0.08);

      const targetKeyIntensity = isMidnight ? 0.6 : 2.4;
      const targetRimIntensity = isMidnight ? 1.45 : 0.75;
      const targetGlowIntensity = isMidnight ? 7.2 : 3.8;
      const targetAmbient = sceneStateRef.current.theme === 'light' ? 1.05 : 0.6;

      keyLight.intensity += (targetKeyIntensity - keyLight.intensity) * 0.05;
      rimLight.intensity += (targetRimIntensity - rimLight.intensity) * 0.05;
      interiorGlow.intensity += (targetGlowIntensity - interiorGlow.intensity) * 0.05;
      ambientLight.intensity += (targetAmbient - ambientLight.intensity) * 0.05;

      if (sceneStateRef.current.isTransitioning) {
        camera.position.lerp(sceneStateRef.current.cameraTargetPos, 0.05);
        controls.target.lerp(sceneStateRef.current.controlsTarget, 0.05);
        if (camera.position.distanceTo(sceneStateRef.current.cameraTargetPos) < 0.08) {
          sceneStateRef.current.isTransitioning = false;
        }
      }

      controls.autoRotate = sceneStateRef.current.autoRotate;
      controls.autoRotateSpeed = 0.65;
      controls.update();

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-2xl border transition-colors duration-300 ${
        isLight
          ? 'border-[#161618]/10 bg-gradient-to-b from-[#ebe6dc] to-[#f6f3ec] shadow-[0_20px_50px_rgba(22,22,24,0.08)]'
          : 'border-white/10 bg-[#0d0f13] shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
      } ${className}`}
    >
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y" />

      {/* Top HUD Bar */}
      <div className="pointer-events-none absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 flex items-center justify-between gap-2">
        <div
          className={`pointer-events-auto flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md ${
            isLight
              ? 'border-[#161618]/10 bg-white/80 text-[#161618]'
              : 'border-white/10 bg-black/55 text-[#e6dfd3]'
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-[#b6914d] animate-pulse" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]">
            3D WebGL Pavilion
          </span>
        </div>

        <div
          className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1 backdrop-blur-md ${
            isLight
              ? 'border-[#161618]/10 bg-white/80 text-[#161618]'
              : 'border-white/10 bg-black/55 text-[#e6dfd3]'
          }`}
        >
          <button
            type="button"
            onClick={() => setMood(mood === 'golden' ? 'midnight' : 'golden')}
            className={`flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-xs font-medium transition ${
              isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'
            }`}
            title="Switch Architectural Lighting"
          >
            {mood === 'golden' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#b6914d]" />
                <span className="hidden xs:inline">Daylight</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-sky-400" />
                <span className="hidden xs:inline">Midnight</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-xs font-medium transition ${
              autoRotate
                ? 'bg-[#b6914d]/15 text-[#9e7b3b]'
                : isLight
                ? 'text-[#161618]/60 hover:bg-black/5'
                : 'text-white/60 hover:bg-white/10'
            }`}
            title="Toggle Auto-Orbit"
          >
            <RotateCw
              className={`h-3.5 w-3.5 ${autoRotate ? 'animate-spin' : ''}`}
              style={{ animationDuration: '8s' }}
            />
            <span className="hidden sm:inline">Orbit</span>
          </button>
        </div>
      </div>

      {/* Bottom Camera Presets */}
      <div className="pointer-events-none absolute inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4 flex flex-wrap items-center justify-between gap-2">
        <div
          className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1 backdrop-blur-md overflow-x-auto no-scrollbar max-w-full ${
            isLight
              ? 'border-[#161618]/10 bg-white/85'
              : 'border-white/10 bg-black/60'
          }`}
        >
          {Object.entries(CAMERA_PRESETS).map(([key, cfg]) => (
            <button
              key={key}
              type="button"
              onClick={() => handlePreset(key)}
              className={`rounded-full px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-medium whitespace-nowrap transition ${
                preset === key
                  ? 'bg-[#b6914d] text-white'
                  : isLight
                  ? 'text-[#161618]/75 hover:bg-black/5'
                  : 'text-white/75 hover:bg-white/10'
              }`}
            >
              {cfg.label}
            </button>
          ))}
        </div>

        <div
          className={`hidden md:flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] backdrop-blur-md ${
            isLight
              ? 'border-[#161618]/10 bg-white/80 text-[#161618]/70'
              : 'border-white/10 bg-black/50 text-white/65'
          }`}
        >
          <Compass className="h-3.5 w-3.5 text-[#b6914d]" />
          <span>Drag to orbit · Scroll to zoom</span>
          <Eye className="ml-1 h-3.5 w-3.5 text-[#b6914d]" />
        </div>
      </div>
    </div>
  );
}
