import React, { useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Center } from '@react-three/drei';
import * as THREE from 'three';

function GlobeModel({ scrollProgress }: { scrollProgress: number }) {
  const { scene } = useGLTF('/scene.gltf');
  const groupRef = React.useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Smooth scroll-linked rotation & auto rotation
      groupRef.current.rotation.y = scrollProgress * Math.PI * 2 + state.clock.getElapsedTime() * 0.1;
      groupRef.current.rotation.x = Math.sin(scrollProgress * Math.PI) * 0.2;
    }
    // Smooth camera zoom / position based on scroll progress
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 15 - scrollProgress * 5, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 2 + scrollProgress * 3, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={scene} scale={[2.5, 2.5, 2.5]} />
      </Center>
    </group>
  );
}

export const SupernovaSpace3D: React.FC = React.memo(() => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        backgroundColor: '#020308',
      }}
    >
      <Canvas
        camera={{ position: [0, 2, 15], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 20, 15]} intensity={2.5} />
        <Environment preset="city" />
        <GlobeModel scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
});

useGLTF.preload('/scene.gltf');

export default SupernovaSpace3D;
