'use client';

import React, { useRef, useEffect, useState, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import {
  createSoftFloorShadowTexture,
  useClientMounted,
  usePlateMaterialRef,
} from './canvasLabelTexture';

export interface VerifiedSample {
  certId: string;
  holderName: string;
  domain: string;
  score: number;
  prs: number;
}

export const VERIFIED_SAMPLES: VerifiedSample[] = [
  {
    certId: 'CERT-DBERT-2026-FSD-117',
    holderName: 'Aman Garg',
    domain: 'Full Stack Web Development',
    score: 88,
    prs: 12,
  },
  {
    certId: 'CERT-DBERT-2026-FSD-156',
    holderName: 'Bhargavi Poola',
    domain: 'Full Stack Web Development',
    score: 88,
    prs: 11,
  },
  {
    certId: 'CERT-DBERT-2026-AIML-104',
    holderName: 'Rukanana Mounika',
    domain: 'Artificial Intelligence & ML',
    score: 88,
    prs: 14,
  },
];

const CORNER_PINS: [number, number][] = [
  [-1.62, 0.92],
  [1.62, 0.92],
  [-1.62, -0.92],
  [1.62, -0.92],
];

function DossierPlaqueMesh({
  sample,
  selectedIndex,
  reducedMotion,
}: {
  sample: VerifiedSample;
  selectedIndex: number;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const plaqueRef = useRef<THREE.Group>(null);
  const sealRef = useRef<THREE.Group>(null);
  const transitionPulse = useRef(0);
  const prevIndex = useRef(selectedIndex);

  const matRef = usePlateMaterialRef({
    width: 1280,
    height: 750,
    bg: '#ffffff',
    border: 'rgba(17, 24, 39, 0.14)',
    eyebrow: 'DBERT STUDIO · DELHI NCR · UDYAM-UP-29-0109046',
    badge: 'SHA-256 VERIFIED',
    title: sample.holderName,
    subtitle: sample.domain,
    accentBar: true,
    rows: [
      { label: 'Credential UUID', value: sample.certId },
      { label: 'Evaluation Rubric', value: `${sample.score} / 100 Verified`, accent: true },
      { label: 'Production PRs', value: `${sample.prs} Merged (35 in Nov)` },
    ],
    footerLeft: 'Verify: dbert.in/verify',
    footerRight: '',
  });
  const [shadowTex] = useState(() => createSoftFloorShadowTexture());

  useEffect(() => {
    if (prevIndex.current !== selectedIndex) {
      prevIndex.current = selectedIndex;
      transitionPulse.current = 1;
    }
  }, [selectedIndex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (transitionPulse.current > 0.001) {
      transitionPulse.current = THREE.MathUtils.damp(transitionPulse.current, 0, 6.5, dt);
    }

    if (rootRef.current) {
      const targetX = reducedMotion ? 0.08 : 0.08 - state.pointer.y * 0.07;
      const targetY = reducedMotion ? -0.16 : -0.16 + state.pointer.x * 0.1;
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetX, 7, dt);
      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetY, 7, dt);
    }

    if (plaqueRef.current && !reducedMotion) {
      const kickZ = transitionPulse.current * 0.2;
      const kickRotY = transitionPulse.current * 0.14;
      plaqueRef.current.position.z = THREE.MathUtils.damp(
        plaqueRef.current.position.z,
        kickZ,
        9,
        dt
      );
      plaqueRef.current.rotation.y = THREE.MathUtils.damp(
        plaqueRef.current.rotation.y,
        kickRotY,
        9,
        dt
      );
    }

    if (sealRef.current && !reducedMotion) {
      sealRef.current.rotation.z = THREE.MathUtils.damp(
        sealRef.current.rotation.z,
        transitionPulse.current * 0.5,
        8,
        dt
      );
    }
  });

  return (
    <group>
      {/* Crisp baked studio floor shadow (zero FBO overhead) */}
      <mesh position={[0, -1.24, -0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.4, 2.2]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>

      <group ref={rootRef} position={[0, 0.04, 0]}>
        <group ref={plaqueRef}>
          {/* Brushed titanium architectural backing frame */}
          <RoundedBox args={[3.56, 2.12, 0.13]} radius={0.05} smoothness={1}>
            <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.78} />
          </RoundedBox>

          {/* Warm stone inner bezel */}
          <RoundedBox args={[3.4, 1.96, 0.06]} radius={0.03} smoothness={1} position={[0, 0, 0.048]}>
            <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.45} />
          </RoundedBox>

          {/* Daylight architectural porcelain face */}
          <mesh position={[0, 0, 0.08]}>
            <planeGeometry args={[3.3, 1.88]} />
            <meshBasicMaterial ref={matRef} toneMapped={false} />
          </mesh>

          {/* Precision steel corner pins */}
          {CORNER_PINS.map(([px, py]) => (
            <mesh key={`${px}-${py}`} position={[px, py, 0.072]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.028, 0.028, 0.02, 20]} />
              <meshStandardMaterial color="#94a3b8" roughness={0.22} metalness={0.88} />
            </mesh>
          ))}

          {/* Physical 3D Signal Vermilion official verification seal medallion */}
          <group ref={sealRef} position={[1.34, -0.68, 0.092]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.14, 0.14, 0.03, 36]} />
              <meshStandardMaterial color="#b93815" roughness={0.34} metalness={0.28} />
            </mesh>
            <mesh position={[0, 0, 0.017]}>
              <ringGeometry args={[0.078, 0.105, 36]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>
          </group>
        </group>

        {/* Minimal machined steel easel stand legs */}
        <RoundedBox
          args={[0.14, 0.42, 0.48]}
          radius={0.02}
          smoothness={3}
          position={[-0.95, -1.08, -0.14]}
          rotation={[0.25, 0, 0]}
        >
          <meshStandardMaterial color="#94a3b8" roughness={0.32} metalness={0.8} />
        </RoundedBox>
        <RoundedBox
          args={[0.14, 0.42, 0.48]}
          radius={0.02}
          smoothness={3}
          position={[0.95, -1.08, -0.14]}
          rotation={[0.25, 0, 0]}
        >
          <meshStandardMaterial color="#94a3b8" roughness={0.32} metalness={0.8} />
        </RoundedBox>
      </group>
    </group>
  );
}

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getReducedMotionServerSnapshot = () => false;

export default function DossierSlab3D({
  selectedIndex = 0,
}: {
  selectedIndex?: number;
}) {
  const mounted = useClientMounted();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const sample = VERIFIED_SAMPLES[selectedIndex] ?? VERIFIED_SAMPLES[0];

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
        position: 'relative',
      }}
      aria-label={`Interactive 3D DBERT Studio Dossier showing ${sample.holderName}`}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.04, 5.15], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 8, 6]} intensity={1.45} />
        <directionalLight position={[-6, 3, -3]} intensity={0.65} color="#f1f5f9" />

        <DossierPlaqueMesh
          sample={sample}
          selectedIndex={selectedIndex}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
