import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Cpu, Activity, Zap } from 'lucide-react';

interface SpatialCoreProps {
  onNavigate: (tab: string) => void;
}

export const SpatialCore: React.FC<SpatialCoreProps> = ({ onNavigate }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [rotationSpeed, setRotationSpeed] = useState<number>(1.0);
  const [selectedTheme, setSelectedTheme] = useState<'cyan' | 'purple' | 'emerald'>('purple');
  const [fps, setFps] = useState<number>(60);

  const themeColors = {
    cyan: { wire: 0x22d3ee, core: 0x0891b2, particle: 0x67e8f9 },
    purple: { wire: 0xc084fc, core: 0x7e22ce, particle: 0xe9d5ff },
    emerald: { wire: 0x34d399, core: 0x047857, particle: 0xa7f3d0 },
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0b10, 0.035);

    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 2, 50);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Objects
    const currentColors = themeColors[selectedTheme];

    // Wireframe Icosahedron
    const icoGeometry = new THREE.IcosahedronGeometry(2.2, 1);
    const icoMaterial = new THREE.MeshStandardMaterial({
      color: currentColors.wire,
      wireframe: true,
      roughness: 0.1,
      metalness: 0.9,
    });
    const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
    scene.add(icosahedron);

    // Dynamic Central Node
    const nodeGeo = new THREE.OctahedronGeometry(1.0, 0);
    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: currentColors.core,
      emissive: currentColors.core,
      emissiveIntensity: 2.0,
      roughness: 0.1,
      metalness: 0.9,
      transmission: 0.5,
      thickness: 1.0,
    });
    const centralNode = new THREE.Mesh(nodeGeo, nodeMat);
    scene.add(centralNode);

    // Particle Field
    const particleCount = 800;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 25;
      positions[i + 1] = (Math.random() - 0.5) * 25;
      positions[i + 2] = (Math.random() - 0.5) * 25;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: currentColors.particle,
      size: 0.05,
      transparent: true,
      opacity: 0.7,
    });
    const particleField = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleField);

    // Mouse parallax interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;

    const animate = (currentTime: number) => {
      frameCount++;
      if (currentTime - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)));
        frameCount = 0;
        lastTime = currentTime;
      }

      targetX = mouseX * 0.5;
      targetY = mouseY * 0.5;

      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (targetY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      const delta = 0.01 * rotationSpeed;
      icosahedron.rotation.x += delta * 0.8;
      icosahedron.rotation.y += delta;
      centralNode.rotation.y -= delta * 1.2;
      particleField.rotation.y += delta * 0.2;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      icoGeometry.dispose();
      icoMaterial.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, [rotationSpeed, selectedTheme]);

  return (
    <div className="spatial-core-page" style={{ position: 'relative', width: '100%', minHeight: '600px', display: 'flex', boxSizing: 'border-box' }}>
      <div ref={mountRef} className="canvas-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }} />
      
      <div className="spatial-overlay" style={{ position: 'relative', zIndex: 10, width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem', boxSizing: 'border-box', gap: '2rem' }}>
        <div className="spatial-hero-left" style={{ maxWidth: '520px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="badge">
            <Zap size={14} /> Next-Gen 3D WebGL Spatial Core
          </div>
          <h3 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', color: '#fff' }}>
            Architecting <span className="text-gradient">Autonomous</span> AI Workflows
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Experience multi-tenant neural orchestration in immersive real-time 3D space. High-performance inference pipelines tailored for enterprise intelligence.
          </p>

          <div className="spatial-controls">
            <div className="control-group">
              <div className="control-label">
                <span>Core Rotation Speed</span>
                <span>{rotationSpeed.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="3.0"
                step="0.1"
                value={rotationSpeed}
                onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                className="control-slider"
              />
            </div>

            <div className="control-group">
              <div className="control-label">
                <span>Core Color Theme</span>
                <span>{selectedTheme.toUpperCase()}</span>
              </div>
              <div className="theme-selector">
                {(['purple', 'cyan', 'emerald'] as const).map((theme) => (
                  <div
                    key={theme}
                    className={`theme-dot ${selectedTheme === theme ? 'active' : ''}`}
                    style={{
                      backgroundColor:
                        theme === 'purple' ? '#c084fc' : theme === 'cyan' ? '#22d3ee' : '#34d399',
                    }}
                    onClick={() => setSelectedTheme(theme)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="spatial-panel-right glass-panel" style={{ width: '380px', maxWidth: '100%', display: 'flex', flexDirection: 'column', gap: '1.25rem', padding: '1.75rem', borderRadius: '20px', boxSizing: 'border-box', background: 'rgba(15, 17, 23, 0.85)', backdropFilter: 'blur(20px)' }}>
          <div className="panel-header">
            <h3>Spatial Telemetry</h3>
            <Activity size={18} color="#22d3ee" />
          </div>

          <div className="telemetry-row">
            <span className="telemetry-key">FPS RENDER</span>
            <span className="telemetry-val">{fps} FPS</span>
          </div>
          <div className="telemetry-row">
            <span className="telemetry-key">POLYGON MESH</span>
            <span className="telemetry-val">420 FACETS</span>
          </div>
          <div className="telemetry-row">
            <span className="telemetry-key">PARTICLE FIELD</span>
            <span className="telemetry-val">800 NODES</span>
          </div>
          <div className="telemetry-row">
            <span className="telemetry-key">WEBGL CONTEXT</span>
            <span className="telemetry-val">ACTIVE (v2.0)</span>
          </div>

          <button
            onClick={() => onNavigate('console')}
            className="btn-primary"
            style={{ width: '100%', marginTop: '0.75rem', justifyContent: 'center' }}
          >
            <Cpu size={16} /> Launch AI Intent Console
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpatialCore;
