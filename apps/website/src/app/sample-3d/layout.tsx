import React from 'react';
import SampleNavShell from '@/components/unslop/SampleNavShell';

export default function Sample3DLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SampleNavShell />
      {children}
    </>
  );
}
