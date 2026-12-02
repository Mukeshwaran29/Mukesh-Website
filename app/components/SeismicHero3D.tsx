'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Edges, Float } from '@react-three/drei';
import * as THREE from 'three';

function EnergyRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
      const scale = 1 + Math.sin(t * 1.4) * 0.03;
      ringRef.current.scale.set(scale, scale, scale);
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.12;
    }
  });

  return (
    <group rotation={[Math.PI * 0.36, -Math.PI * 0.14, 0]}>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.65, 0.022, 24, 96]} />
        <meshStandardMaterial
          color="#FE5000"
          emissive="#FE5000"
          emissiveIntensity={2.2}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.95, 0.008, 16, 96]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={0.65}
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}

function GlassCard({
  position,
  rotation,
  scale = [1, 1, 1],
  accent = false,
  floatSpeed = 1.4,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: [number, number, number];
  accent?: boolean;
  floatSpeed?: number;
}) {
  return (
    <Float speed={floatSpeed} rotationIntensity={0.25} floatIntensity={0.35}>
      <group position={position} rotation={rotation} scale={scale}>
        <RoundedBox args={[1.75, 1.1, 0.055]} radius={0.05} smoothness={4}>
          <meshPhysicalMaterial
            color={accent ? '#1c1412' : '#13141b'}
            transparent
            opacity={0.68}
            roughness={0.18}
            metalness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
          <Edges
            scale={1.003}
            threshold={15}
            color={accent ? '#FF8A4C' : '#ffffff'}
            transparent
            opacity={accent ? 0.8 : 0.45}
          />
        </RoundedBox>
        {/* Subtle inner accent bar to evoke live presentation / data cards */}
        <mesh position={[-0.55, 0.28, 0.032]}>
          <planeGeometry args={[0.38, 0.06]} />
          <meshBasicMaterial color={accent ? '#FE5000' : '#FAFAFA'} transparent opacity={accent ? 0.95 : 0.65} />
        </mesh>
        <mesh position={[-0.25, 0.10, 0.032]}>
          <planeGeometry args={[0.98, 0.03]} />
          <meshBasicMaterial color="#B4B8C5" transparent opacity={0.35} />
        </mesh>
        <mesh position={[-0.38, -0.04, 0.032]}>
          <planeGeometry args={[0.72, 0.03]} />
          <meshBasicMaterial color="#B4B8C5" transparent opacity={0.25} />
        </mesh>
        <mesh position={[0.42, -0.26, 0.032]}>
          <planeGeometry args={[0.52, 0.16]} />
          <meshBasicMaterial color="#FE5000" transparent opacity={accent ? 0.35 : 0.18} />
        </mesh>
      </group>
    </Float>
  );
}

function AmbientParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 80;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const orange = new THREE.Color('#FE5000');
    const white = new THREE.Color('#FFFFFF');

    for (let i = 0; i < count; i++) {
      const radius = 1.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pos[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      pos[i * 3 + 1] = radius * Math.sin(phi) * 0.85;
      pos[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const c = i % 3 === 0 ? orange : white;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

function DeckScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    const targetY = pointer.x * 0.22;
    const targetX = -pointer.y * 0.14;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
  });

  return (
    <group ref={groupRef}>
      <EnergyRing />
      <GlassCard
        position={[-0.42, 0.58, 0.35]}
        rotation={[0.25, -0.45, 0.08]}
        scale={[0.92, 0.92, 0.92]}
        accent
        floatSpeed={1.6}
      />
      <GlassCard
        position={[0.38, 0.02, -0.15]}
        rotation={[-0.18, -0.35, -0.06]}
        scale={[1.0, 1.0, 1.0]}
        floatSpeed={1.25}
      />
      <GlassCard
        position={[-0.22, -0.62, 0.22]}
        rotation={[0.2, -0.25, 0.04]}
        scale={[0.88, 0.88, 0.88]}
        floatSpeed={1.5}
      />
      <AmbientParticles />
    </group>
  );
}

function ReducedMotionFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-64 h-64">
        <div className="absolute inset-0 rounded-full border border-[#FE5000]/50 shadow-[0_0_40px_rgba(254,80,0,0.25)]" />
        <div className="absolute inset-6 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/20 -rotate-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]" />
        <div className="absolute inset-10 rounded-xl bg-[#FE5000]/10 backdrop-blur-md border border-[#FE5000]/40 rotate-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]" />
      </div>
    </div>
  );
}

export function SeismicHero3D() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (reducedMotion) {
    return <ReducedMotionFallback />;
  }

  return (
    <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[440px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 4]} intensity={1.6} color="#FFFFFF" />
        <pointLight position={[-3, -2, 3]} intensity={1.8} color="#FE5000" />
        <pointLight position={[3, 2, -2]} intensity={0.9} color="#FF8A4C" />
        <DeckScene />
      </Canvas>
    </div>
  );
}
