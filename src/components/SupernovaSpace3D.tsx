import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const SupernovaSpace3D: React.FC = React.memo(() => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup with deep space fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020308, 0.012);

    const camera = new THREE.PerspectiveCamera(
      65,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.set(0, 5, 25);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x111827, 1.8);
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0x22d3ee, 5, 120);
    sunLight.position.set(0, 20, 10);
    scene.add(sunLight);

    // Soft radial circular glow sprite texture (zero square cubes, zero sudden flashes)
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.2, 'rgba(34, 211, 238, 0.9)');
      gradient.addColorStop(0.5, 'rgba(192, 132, 252, 0.4)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 128);
    }
    const glowTexture = new THREE.CanvasTexture(canvas);

    // 1. Illuminated US-to-Ljubljana Data Particle Constellation
    const particleCount = 4000;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleCols = new Float32Array(particleCount * 3);

    const usCenter = new THREE.Vector3(-15, 2, -10);
    const ljubljanaCenter = new THREE.Vector3(15, 2, -10);

    for (let i = 0; i < particleCount; i++) {
      const t = Math.random();
      // Arc between US and Ljubljana
      const x = THREE.MathUtils.lerp(usCenter.x, ljubljanaCenter.x, t) + (Math.random() - 0.5) * 8;
      const y = Math.sin(t * Math.PI) * 12 + (Math.random() - 0.5) * 3;
      const z = THREE.MathUtils.lerp(usCenter.z, ljubljanaCenter.z, t) + (Math.random() - 0.5) * 8;

      particlePos[i * 3] = x;
      particlePos[i * 3 + 1] = y;
      particlePos[i * 3 + 2] = z;

      const color = t < 0.5 ? new THREE.Color(0x22d3ee) : new THREE.Color(0xc084fc);
      particleCols[i * 3] = color.r;
      particleCols[i * 3 + 1] = color.g;
      particleCols[i * 3 + 2] = color.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleCols, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.65,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      map: glowTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dataConstellation = new THREE.Points(particleGeo, particleMat);
    scene.add(dataConstellation);

    // 2. Rising 3D Data Towers (InstancedMesh) that rise as you scroll
    const towerCount = 60;
    const towerGeo = new THREE.BoxGeometry(0.8, 1, 0.8);
    // Pivot at bottom of geometry for clean vertical growth
    towerGeo.translate(0, 0.5, 0);

    const towerMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.85,
    });

    const instancedTowers = new THREE.InstancedMesh(towerGeo, towerMat, towerCount);
    const dummy = new THREE.Object3D();
    const towerHeights = new Float32Array(towerCount);

    for (let i = 0; i < towerCount; i++) {
      const angle = (i / towerCount) * Math.PI * 2;
      const radius = 12 + Math.random() * 25;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius - 20;
      const h = 2 + Math.random() * 8;
      towerHeights[i] = h;

      dummy.position.set(x, -5, z);
      dummy.scale.set(1, 0.01, 1); // Start flat
      dummy.updateMatrix();
      instancedTowers.setMatrixAt(i, dummy.matrix);
    }
    instancedTowers.instanceMatrix.needsUpdate = true;
    scene.add(instancedTowers);

    // Scroll state
    let scrollProgress = 0;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.max(0, Math.min(1, scrollY / maxScroll));

      // Camera moves forward into data towers as you scroll
      camera.position.z = 25 - scrollProgress * 35;
      camera.position.y = 5 + scrollProgress * 8;
      camera.rotation.x = -scrollProgress * 0.2;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Constellation rotation
      dataConstellation.rotation.y = elapsedTime * 0.05;

      // Towers rise as scrollProgress increases
      for (let i = 0; i < towerCount; i++) {
        const angle = (i / towerCount) * Math.PI * 2;
        const radius = 12 + (i % 5) * 5;
        const x = Math.cos(angle + elapsedTime * 0.02) * radius;
        const z = Math.sin(angle + elapsedTime * 0.02) * radius - 20;
        const baseH = towerHeights[i];
        
        // Height scales up with scrollProgress plus subtle wave
        const currentH = Math.max(0.2, baseH * (scrollProgress * 1.2 + 0.3) + Math.sin(elapsedTime * 2 + i) * 0.5);

        dummy.position.set(x, -5, z);
        dummy.scale.set(1, currentH, 1);
        dummy.updateMatrix();
        instancedTowers.setMatrixAt(i, dummy.matrix);
      }
      instancedTowers.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      glowTexture.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      towerGeo.dispose();
      towerMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
});

export default SupernovaSpace3D;
