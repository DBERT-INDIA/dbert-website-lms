'use client';

import React, { Component, useEffect, useRef, useState } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

class Scene3DErrorBoundary extends Component<{ fallback: React.ReactNode; children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully show static fallback when WebGL context fails
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function Lazy3DStage({
  label = 'Interactive preview',
  minHeight = 320,
  children,
}: {
  label?: string;
  minHeight?: number;
  children: React.ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof window === 'undefined') return;
    if (typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setShouldMount(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldMount(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallback = (
    <div
      style={{
        minHeight,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 10,
        border: '1px dashed var(--border-strong, #cbd5e1)',
        color: 'var(--text-secondary, #334155)',
        fontFamily: 'var(--font-m)',
        fontSize: 13,
        padding: 16,
        textAlign: 'center',
      }}
    >
      {label}
    </div>
  );

  return (
    <div ref={hostRef} style={{ minHeight }}>
      {shouldMount ? <Scene3DErrorBoundary fallback={fallback}>{children}</Scene3DErrorBoundary> : fallback}
    </div>
  );
}
