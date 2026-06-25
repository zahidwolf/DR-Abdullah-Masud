'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MouseRef {
  current: { x: number; y: number };
}

function ToothModel({ mouse }: { mouse: MouseRef }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.25 + mouse.current.x * 0.15;
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.1 + mouse.current.y * 0.1;
    // Keep anchored on the right — subtle parallax only
    groupRef.current.position.x = 5.5 + mouse.current.x * 0.15;
    groupRef.current.position.y = 0.3 + mouse.current.y * 0.1;
  });

  const tealMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0d9e8a',
        emissive: '#0d9e8a',
        emissiveIntensity: 0.25,
        metalness: 0.6,
        roughness: 0.2,
        transparent: true,
        opacity: 0.4,
      }),
    []
  );

  const tealLightMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#14b8a0',
        emissive: '#14b8a0',
        emissiveIntensity: 0.2,
        metalness: 0.5,
        roughness: 0.3,
        transparent: true,
        opacity: 0.35,
      }),
    []
  );

  return (
    <group ref={groupRef} position={[5.5, 0.3, -4]}>
      <mesh material={tealMat}>
        <icosahedronGeometry args={[1, 1]} />
      </mesh>
      <mesh position={[0, -1.2, 0.2]} material={tealLightMat}>
        <coneGeometry args={[0.45, 1, 8]} />
      </mesh>
      <mesh position={[0.5, 0.7, 0.4]} material={tealMat}>
        <sphereGeometry args={[0.2, 16, 16]} />
      </mesh>
      <mesh position={[-0.4, 0.6, 0.3]} material={tealMat}>
        <sphereGeometry args={[0.18, 16, 16]} />
      </mesh>
    </group>
  );
}

function FloatingParticles({ count, mouse }: { count: number; mouse: MouseRef }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Restrict particles to right half of scene (x > 0)
      positions[i * 3] = Math.random() * 14 + 1;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15 - 5;
      velocities[i] = 0.002 + Math.random() * 0.008;

      const isTeal = Math.random() > 0.35;
      colors[i * 3] = isTeal ? 0.051 : 0.078;
      colors[i * 3 + 1] = isTeal ? 0.62 : 0.722;
      colors[i * 3 + 2] = isTeal ? 0.541 : 0.627;
    }

    return { positions, velocities, colors };
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const pos = geo.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += velocities[i];
      if (pos[i * 3 + 1] > 12) {
        pos[i * 3 + 1] = -12;
      }
    }
    geo.attributes.position.needsUpdate = true;

    pointsRef.current.rotation.y = mouse.current.x * 0.03;
    pointsRef.current.rotation.x = mouse.current.y * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function HolographicGrid({ mouse }: { mouse: MouseRef }) {
  const gridRef = useRef<THREE.GridHelper>(null);
  const grid = useMemo(() => new THREE.GridHelper(30, 30, 0x0d9e8a, 0x0f1f1a), []);

  useFrame(() => {
    if (gridRef.current) {
      gridRef.current.position.x = 5 + mouse.current.x * 0.15;
    }
  });

  return <primitive ref={gridRef} object={grid} position={[5, -4, 0]} />;
}

function Scene({ mouse }: { mouse: MouseRef }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[12, 10, 10]} intensity={1} color="#0d9e8a" />
      <pointLight position={[8, -5, 5]} intensity={0.4} color="#0d9e8a" />
      <ToothModel mouse={mouse} />
      <FloatingParticles count={600} mouse={mouse} />
      <HolographicGrid mouse={mouse} />
      <fog attach="fog" args={['#0f1f1a', 8, 35]} />
    </>
  );
}

export default function HeroCanvas() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="absolute inset-0 -z-10 pointer-events-none hidden md:block">
      <Canvas
        camera={{ position: [2, 2, 10], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Scene mouse={mouse} />
      </Canvas>
    </div>
  );
}
