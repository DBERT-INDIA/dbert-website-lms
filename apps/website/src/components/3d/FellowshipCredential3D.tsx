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

export const CREDENTIAL_DOCS = [
  {
    id: 'cert',
    eyebrow: 'Document 01 · Official Credential',
    badge: 'UUID VERIFIED',
    title: 'Certificate of Completion',
    subtitle: '2-Month Applied AI Engineering Fellowship on Live Venture Repositories',
    rows: [
      { label: 'Credential UUID', value: 'CERT-DBERT-2026-FSD-117', accent: true },
      { label: 'Verification Registry', value: 'dbert.in/verify & /directory' },
      { label: 'Turnitin & Auth', value: 'Included in ₹1,999 Track' },
    ],
    footerLeft: 'DBERT · UDYAM-UP-29-0109046',
    footerRight: '',
  },
  {
    id: 'eval',
    eyebrow: 'Document 02 · Staff Audit',
    badge: '9 DIMENSIONS',
    title: 'Academic Project Evaluation',
    subtitle: 'Graded across 9 objective production engineering dimensions (65–84 scale)',
    rows: [
      { label: 'Code Quality & Linting', value: 'PEP8 / ESLint / Typed', accent: true },
      { label: 'Architecture & Security', value: 'Zero Hardcoded Secrets' },
      { label: 'Testing & Docs', value: 'Integration + ADRs Passed' },
    ],
    footerLeft: 'Venture Squads: Alkame · Gayatri AI',
    footerRight: 'Merged PR Proof',
  },
  {
    id: 'lor',
    eyebrow: 'Document 03 · Signed Endorsement',
    badge: 'STAFF SIGNED',
    title: 'Letter of Recommendation',
    subtitle: 'Signed by the senior DBERT engineer who reviewed your pull requests',
    rows: [
      { label: 'Lead Reviewer', value: '@ainabhinavsharma', accent: true },
      { label: 'Repo Assignment', value: 'Live Production Venture Squad' },
      { label: 'Placement Support', value: 'Internal & Hiring Partners' },
    ],
    footerLeft: 'Recruiter Auditable',
    footerRight: '96+ Verified Fellows',
  },
];

function CredentialSheet({
  doc,
  index,
  activeDoc,
  onSelect,
}: {
  doc: (typeof CREDENTIAL_DOCS)[number];
  index: number;
  activeDoc: number;
  onSelect: (idx: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const isActive = activeDoc === index;

  const matRef = usePlateMaterialRef({
    width: 1280,
    height: 740,
    bg: isActive ? '#ffffff' : '#f8fafc',
    border: isActive ? '#b93815' : 'rgba(17, 24, 39, 0.14)',
    accentBar: true,
    eyebrow: doc.eyebrow,
    badge: doc.badge,
    title: doc.title,
    subtitle: doc.subtitle,
    rows: doc.rows,
    footerLeft: doc.footerLeft,
    footerRight: doc.footerRight,
  });

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const offset = index - activeDoc;
    const targetX = offset * 0.72;
    const targetY = isActive ? 0.16 : -Math.abs(offset) * 0.08;
    const targetZ = isActive ? 0.56 : -Math.abs(offset) * 0.48;
    const targetRotY = -offset * 0.2;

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
      {/* Brushed silver archival folio sleeve */}
      <RoundedBox args={[3.04, 1.84, 0.07]} radius={0.035} smoothness={1}>
        <meshStandardMaterial
          color={isActive ? '#cbd5e1' : '#e2e8f0'}
          roughness={0.3}
          metalness={0.78}
        />
      </RoundedBox>

      {/* Razor-sharp Daylight cotton-paper credential sheet */}
      <mesh position={[0, 0, 0.037]}>
        <planeGeometry args={[2.9, 1.72]} />
        <meshBasicMaterial ref={matRef} toneMapped={false} />
      </mesh>

      {/* Physical embossed Signal Vermilion seal medallion on Document 01 */}
      {index === 0 && (
        <group position={[1.18, -0.68, 0.045]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 0.025, 32]} />
            <meshStandardMaterial color="#b93815" roughness={0.32} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <ringGeometry args={[0.058, 0.082, 32]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function TrayShadow() {
  const [shadowTex] = useState(() => createSoftFloorShadowTexture());
  return (
    <mesh position={[0, -1.12, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[5.2, 2.2]} />
      <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
    </mesh>
  );
}

export default function FellowshipCredential3D({
  activeDoc,
  onSelectDoc,
}: {
  activeDoc: number;
  onSelectDoc: (idx: number) => void;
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
      aria-label="Interactive 3D three-document Fellowship credential packet"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.08, 5.45], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[5, 8, 6]} intensity={1.45} />
        <directionalLight position={[-5, 2, -2]} intensity={0.65} color="#f1f5f9" />

        <TrayShadow />

        {/* Archival brushed aluminum display tray */}
        <RoundedBox args={[3.9, 0.08, 1.25]} radius={0.025} smoothness={3} position={[0, -1.06, 0.05]}>
          <meshStandardMaterial color="#94a3b8" roughness={0.34} metalness={0.8} />
        </RoundedBox>

        <group>
          {CREDENTIAL_DOCS.map((doc, idx) => (
            <CredentialSheet
              key={doc.id}
              doc={doc}
              index={idx}
              activeDoc={activeDoc}
              onSelect={onSelectDoc}
            />
          ))}
        </group>
      </Canvas>
    </div>
  );
}
