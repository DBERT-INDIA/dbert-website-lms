'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import {
  createSoftFloorShadowTexture,
  useClientMounted,
  usePlateMaterialRef,
} from './canvasLabelTexture';
import type { LaunchpadDomain } from '@/data/launchpadDomains';

function BlueprintAssembly({ domain }: { domain: LaunchpadDomain }) {
  const rootRef = useRef<THREE.Group>(null);
  const centerRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);

  const transitionPulse = useRef(0);
  const prevDomainId = useRef(domain.id);

  const m1 = domain.curriculum[0];
  const m2 = domain.curriculum[1];
  const primaryRepo = domain.githubRepos[0];

  const centerMatRef = usePlateMaterialRef({
    width: 1280,
    height: 640,
    bg: '#ffffff',
    border: '#b93815',
    accentBar: true,
    badge: domain.price,
    eyebrow: `LAUNCHPAD TRACK · ${domain.duration} · 8 SPRINTS`,
    title: domain.name,
    subtitle: domain.tagline,
    rows: [
      {
        label: 'Primary Repo',
        value: primaryRepo ? primaryRepo.name : 'DBERT Studio Repo',
        accent: true,
      },
      {
        label: 'Weekly Pace',
        value: '10–15 hrs/wk · Senior PR Reviews',
      },
      {
        label: 'Authentication',
        value: 'SHA-256 Verified · dbert.in/verify',
      },
    ],
  });

  const m1MatRef = usePlateMaterialRef({
    width: 960,
    height: 620,
    bg: '#f8fafc',
    border: 'rgba(17, 24, 39, 0.14)',
    compact: true,
    fontScale: 1.38,
    eyebrow: m1 ? m1.period : 'Month 1 (Weeks 1–4)',
    title: m1 ? m1.title : 'Foundations & Architecture',
    subtitle: m1?.topics[0] ?? 'Production codebase deliverables',
    footerLeft: `${m1?.topics.length ?? 4} sprint modules`,
    footerRight: 'PR Review 1–4',
  });

  const m2MatRef = usePlateMaterialRef({
    width: 960,
    height: 620,
    bg: '#f8fafc',
    border: 'rgba(17, 24, 39, 0.14)',
    compact: true,
    fontScale: 1.38,
    eyebrow: m2 ? m2.period : 'Month 2 (Weeks 5–8)',
    title: m2 ? m2.title : 'Deployment & Capstone',
    subtitle: m2?.topics[0] ?? 'Production codebase deliverables',
    footerLeft: `${m2?.topics.length ?? 4} sprint modules`,
    footerRight: 'Capstone Ship',
  });

  const [shadowTex] = useState(() => createSoftFloorShadowTexture());

  useEffect(() => {
    if (prevDomainId.current !== domain.id) {
      prevDomainId.current = domain.id;
      transitionPulse.current = 1;
    }
  }, [domain.id]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (transitionPulse.current > 0.001) {
      transitionPulse.current = THREE.MathUtils.damp(transitionPulse.current, 0, 7, dt);
    }

    if (rootRef.current) {
      const targetY = state.pointer.x * 0.08;
      const targetX = 0.08 - state.pointer.y * 0.05;
      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetY, 7, dt);
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetX, 7, dt);
    }

    if (centerRef.current) {
      const targetZ = 0.14 + transitionPulse.current * 0.22;
      centerRef.current.position.z = THREE.MathUtils.damp(
        centerRef.current.position.z,
        targetZ,
        10,
        dt
      );
    }

    if (leftWingRef.current) {
      const targetRotY = 0.15 + transitionPulse.current * 0.22;
      leftWingRef.current.rotation.y = THREE.MathUtils.damp(
        leftWingRef.current.rotation.y,
        targetRotY,
        9,
        dt
      );
    }

    if (rightWingRef.current) {
      const targetRotY = -0.15 - transitionPulse.current * 0.22;
      rightWingRef.current.rotation.y = THREE.MathUtils.damp(
        rightWingRef.current.rotation.y,
        targetRotY,
        9,
        dt
      );
    }
  });

  return (
    <group>
      <mesh position={[0, -1.32, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.2, 2.2]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>

      <group ref={rootRef}>
        {/* Central Domain & Repo Plaque in brushed titanium frame */}
        <group ref={centerRef} position={[0, 0.48, 0.14]}>
          <RoundedBox args={[3.36, 1.56, 0.11]} radius={0.04} smoothness={1}>
            <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.78} />
          </RoundedBox>
          <mesh position={[0, 0, 0.058]}>
            <planeGeometry args={[3.18, 1.42]} />
            <meshBasicMaterial ref={centerMatRef} toneMapped={false} />
          </mesh>
        </group>

        {/* Structural brushed aluminum spine behind panels */}
        <RoundedBox args={[0.14, 1.0, 0.08]} radius={0.02} smoothness={1} position={[0, -0.34, 0.06]}>
          <meshStandardMaterial color="#94a3b8" roughness={0.34} metalness={0.8} />
        </RoundedBox>
        <RoundedBox args={[0.92, 0.07, 0.06]} radius={0.02} smoothness={1} position={[0, -0.72, 0.06]}>
          <meshStandardMaterial color="#b93815" roughness={0.34} metalness={0.3} />
        </RoundedBox>

        {/* Left Wing: Month 1 */}
        <group ref={leftWingRef} position={[-1.08, -0.72, 0.24]} rotation={[0, 0.15, 0]}>
          <RoundedBox args={[1.72, 1.02, 0.09]} radius={0.035} smoothness={1}>
            <meshStandardMaterial color="#cbd5e1" roughness={0.32} metalness={0.74} />
          </RoundedBox>
          <mesh position={[0, 0, 0.048]}>
            <planeGeometry args={[1.6, 0.92]} />
            <meshBasicMaterial ref={m1MatRef} toneMapped={false} />
          </mesh>
        </group>

        {/* Right Wing: Month 2 */}
        <group ref={rightWingRef} position={[1.08, -0.72, 0.24]} rotation={[0, -0.15, 0]}>
          <RoundedBox args={[1.72, 1.02, 0.09]} radius={0.035} smoothness={1}>
            <meshStandardMaterial color="#cbd5e1" roughness={0.32} metalness={0.74} />
          </RoundedBox>
          <mesh position={[0, 0, 0.048]}>
            <planeGeometry args={[1.6, 0.92]} />
            <meshBasicMaterial ref={m2MatRef} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default function LaunchpadBlueprint3D({ domain }: { domain: LaunchpadDomain }) {
  const mounted = useClientMounted();

  if (!mounted) {
    return (
      <div
        style={{
          width: '100%',
          height: '400px',
          borderRadius: '12px',
          backgroundColor: 'var(--surface-raised)',
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      style={{
        width: '100%',
        height: '400px',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
      aria-label={`3D Launchpad sprint blueprint for ${domain.name}`}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.02, 5.55], fov: 31 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[5, 8, 6]} intensity={1.45} />
        <directionalLight position={[-5, 2, -3]} intensity={0.65} color="#f1f5f9" />

        <BlueprintAssembly domain={domain} />
      </Canvas>
    </div>
  );
}
