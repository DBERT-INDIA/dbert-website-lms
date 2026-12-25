'use client';

import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import {
  createSoftFloorShadowTexture,
  useClientMounted,
  usePlateMaterialRef,
} from './canvasLabelTexture';

export interface VentureBladeData {
  name: string;
  sector: string;
  metrics: string;
  stack: string;
}

const DEFAULT_BLADES: VentureBladeData[] = [
  {
    name: 'Alkame Inc.',
    sector: 'Fintech & Market Intelligence',
    metrics: '₹1.2Cr Seed · <100ms Latency',
    stack: 'Redis · Kafka · pgvector · 6,300+ Stocks',
  },
  {
    name: 'Cognitive Solutions',
    sector: 'Robotics & Computer Vision',
    metrics: '98.4% Precision · -40% Downtime',
    stack: 'On-Prem GPU · PyTorch Weights',
  },
  {
    name: 'Digital Blaize',
    sector: 'Enterprise AI & Upskilling',
    metrics: '15-Day Onboarding · -50% Time',
    stack: 'Container Sandboxes · DBERT_AI',
  },
  {
    name: 'Gayatri AI',
    sector: 'EdTech & Open Source',
    metrics: '10+ Schools · ₹0 API Cost',
    stack: 'Offline Multi-Agent Orchestrator',
  },
  {
    name: 'Dhanvee',
    sector: 'Fintech & People-First Lending',
    metrics: '4 Role Tracks · 7 Hub Cities',
    stack: 'Next.js 15 · Drizzle · PostgreSQL',
  },
];

function VentureDossierCard({
  blade,
  index,
  activeIndex,
  onSelect,
}: {
  blade: VentureBladeData;
  index: number;
  activeIndex: number;
  onSelect: (idx: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const isActive = activeIndex === index;
  const metricParts = blade.metrics.split('|').map((s) => s.trim());

  const matRef = usePlateMaterialRef({
    width: 1280,
    height: 760,
    bg: isActive ? '#ffffff' : '#f8fafc',
    border: isActive ? '#b93815' : 'rgba(17, 24, 39, 0.14)',
    accentBar: true,
    eyebrow: `VENTURE 0${index + 1} · ${blade.sector}`,
    badge: isActive ? 'ACTIVE CASE STUDY' : undefined,
    title: blade.name,
    subtitle: blade.stack,
    rows: [
      { label: 'Headline Impact', value: metricParts[0] || blade.metrics, accent: true },
      ...(metricParts[1] ? [{ label: 'Performance', value: metricParts[1] }] : []),
      ...(metricParts[2] ? [{ label: 'Scale / Stage', value: metricParts[2] }] : []),
    ],
    footerLeft: 'DBERT Incubated Venture',
    footerRight: 'Cohort 2026',
  });

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const offset = index - activeIndex;
    const targetX = offset * 0.44;
    const targetY = isActive ? 0.12 : -Math.abs(offset) * 0.06;
    const targetZ = isActive ? 0.65 : -Math.abs(offset) * 0.38;
    const targetRotY = -offset * 0.14;

    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 8, dt);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 8, dt);
    groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 8, dt);
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotY,
      8,
      dt
    );
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
    >
      {/* Brushed titanium architectural tray frame */}
      <RoundedBox args={[3.08, 1.88, 0.08]} radius={0.035} smoothness={1}>
        <meshStandardMaterial
          color={isActive ? '#cbd5e1' : '#e2e8f0'}
          roughness={0.3}
          metalness={0.78}
        />
      </RoundedBox>

      {/* Razor-sharp Daylight paper face */}
      <mesh position={[0, 0, 0.043]}>
        <planeGeometry args={[2.94, 1.76]} />
        <meshBasicMaterial ref={matRef} toneMapped={false} />
      </mesh>
    </group>
  );
}

function DeckShadow() {
  const [shadowTex] = useState(() => createSoftFloorShadowTexture());
  return (
    <mesh position={[0, -1.14, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[5.4, 2.2]} />
      <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
    </mesh>
  );
}

export default function VentureStack3D({
  activeIndex,
  onSelect,
  blades = DEFAULT_BLADES,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  blades?: VentureBladeData[];
}) {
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
        cursor: 'pointer',
      }}
      aria-label="Interactive 3D venture portfolio dossier deck"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.08, 5.55], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[5, 8, 6]} intensity={1.45} />
        <directionalLight position={[-5, 2, -2]} intensity={0.65} color="#f1f5f9" />

        <DeckShadow />

        {/* Brushed steel index rail base */}
        <RoundedBox args={[4.2, 0.08, 1.2]} radius={0.025} smoothness={1} position={[0, -1.08, 0]}>
          <meshStandardMaterial color="#94a3b8" roughness={0.34} metalness={0.8} />
        </RoundedBox>

        <group>
          {blades.map((blade, idx) => (
            <VentureDossierCard
              key={blade.name}
              blade={blade}
              index={idx}
              activeIndex={activeIndex}
              onSelect={onSelect}
            />
          ))}
        </group>
      </Canvas>
    </div>
  );
}
