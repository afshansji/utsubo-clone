'use client';

import { useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const emptySubscribe = () => () => {};
function useHasMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const PARTICLE_COUNT = 2000;

function generateParticleData(count: number) {
  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const golden = (1 + Math.sqrt(5)) / 2;
    const theta = (2 * Math.PI * i) / golden;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const radius = 8 + ((i * 7919) % 1200) / 100;
    pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
    pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    pos[i3 + 2] = radius * Math.cos(phi);
    vel[i3] = (((i * 3571) % 1000) / 1000 - 0.5) * 0.002;
    vel[i3 + 1] = (((i * 5347) % 1000) / 1000 - 0.5) * 0.002;
    vel[i3 + 2] = (((i * 7127) % 1000) / 1000 - 0.5) * 0.002;
  }
  return { positions: pos, velocities: vel };
}

const initialData = generateParticleData(PARTICLE_COUNT);

function Particles() {
  const meshRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const geometry = meshRef.current.geometry;
    const posAttr = geometry.attributes.position;
    const posArray = posAttr.array as Float32Array;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      posArray[i3] += initialData.velocities[i3] + Math.sin(time * 0.3 + i) * 0.001;
      posArray[i3 + 1] += initialData.velocities[i3 + 1] + Math.cos(time * 0.2 + i) * 0.001;
      posArray[i3 + 2] += initialData.velocities[i3 + 2];

      const dist = Math.sqrt(
        posArray[i3] ** 2 + posArray[i3 + 1] ** 2 + posArray[i3 + 2] ** 2
      );
      if (dist > 20) {
        const scale = 20 / dist;
        posArray[i3] *= scale;
        posArray[i3 + 1] *= scale;
        posArray[i3 + 2] *= scale;
      }
    }
    posAttr.needsUpdate = true;
    meshRef.current.rotation.y = time * 0.02;
    meshRef.current.rotation.x = Math.sin(time * 0.01) * 0.1;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[initialData.positions, 3]}
          count={PARTICLE_COUNT}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#c9a84c"
        size={0.04}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const GEOMETRY_COUNT = 6;
const geometryPositions: [number, number, number][] = Array.from(
  { length: GEOMETRY_COUNT },
  (_, i) => {
    const angle = (i / GEOMETRY_COUNT) * Math.PI * 2;
    const radius = 5;
    return [
      Math.cos(angle) * radius,
      Math.sin(angle) * 2,
      Math.sin(angle) * radius,
    ];
  }
);

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    groupRef.current.rotation.y = time * 0.05;
    groupRef.current.rotation.x = Math.sin(time * 0.03) * 0.2;
  });

  return (
    <group ref={groupRef}>
      {geometryPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshBasicMaterial
            color="#c9a84c"
            transparent
            opacity={0.3}
            wireframe
          />
        </mesh>
      ))}
    </group>
  );
}

function WireframeSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    meshRef.current.rotation.y = time * 0.03;
    meshRef.current.rotation.z = time * 0.02;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[3, 2]} />
      <meshBasicMaterial
        color="#c9a84c"
        transparent
        opacity={0.08}
        wireframe
      />
    </mesh>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <Particles />
      <FloatingGeometry />
      <WireframeSphere />
    </>
  );
}

export default function Scene3D() {
  const mounted = useHasMounted();

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
