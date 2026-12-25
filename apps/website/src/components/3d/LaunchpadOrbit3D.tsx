'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Torus, Sphere, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function LaunchpadRings({ activeTrack }: { activeTrack: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    const targetY = -0.3 + activeTrack * 0.16;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.08);
  });

  return (
    <group ref={groupRef} rotation={[0.35, -0.3, 0]}>
      <Torus args={[1.35, 0.045, 24, 64]} rotation={[Math.PI / 2.4, 0.2, 0]} castShadow>
        <meshStandardMaterial color="#2a3140" roughness={0.5} metalness={0.45} />
      </Torus>
      <Torus args={[0.95, 0.035, 24, 64]} rotation={[Math.PI / 1.8, -0.35, 0]} castShadow>
        <meshStandardMaterial color="#475569" roughness={0.45} metalness={0.55} />
      </Torus>
      <Sphere args={[0.36, 32, 32]} castShadow>
        <meshStandardMaterial color="#b93815" roughness={0.35} metalness={0.25} />
      </Sphere>
    </group>
  );
}

export default function LaunchpadOrbit3D({ activeTrack = 0 }: { activeTrack?: number }) {
  return (
    <div
      style={{
        width: '100%',
        height: '360px',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
      aria-label="3D Launchpad trajectory model"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.2, 4.4], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 6, 5]} intensity={1.35} castShadow />
        <directionalLight position={[-4, -2, 3]} intensity={0.4} color="#cbd5e1" />

        <LaunchpadRings activeTrack={activeTrack} />

        <ContactShadows position={[0, -1.25, 0]} opacity={0.28} scale={6} blur={2} far={2.5} />
      </Canvas>
    </div>
  );
}
