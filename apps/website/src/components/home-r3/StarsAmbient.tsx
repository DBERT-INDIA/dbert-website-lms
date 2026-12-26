'use client';

import React, { useEffect, useRef } from 'react';

export default function StarsAmbient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let seed = 918273;
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const dust = Array.from({ length: 760 }, () => [rand(), rand(), rand(), rand(), rand()]);

    let width = 0;
    let height = 0;
    let small = false;
    let frame = 0;
    let last = 0;
    let time = 0;

    const fit = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      width = r.width;
      height = r.height;
      small = width <= 740;
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#d4ecfc';
      const count = small ? 120 : 480;
      for (let k = 0; k < count; k++) {
        const [u, v, r, a, b] = dust[k];
        const x = (u + time * 0.004 * r) % 1;
        const y = (v + time * 0.01 * (a + 0.35)) % 1;
        const s = 0.45 + 1.6 * r * r;
        ctx.globalAlpha =
          (0.06 + 0.3 * b) * (0.7 + 0.3 * Math.sin(a * Math.PI * 2 + time * 1.4)) * Math.sin(y * Math.PI);
        ctx.fillRect(x * width, y * height, s, s);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = 0;
      if (reduceQuery.matches || document.hidden) return;
      if (!last || now - last >= 30) {
        const elapsed = last ? Math.min(0.3, (now - last) * 0.001) : 0.016;
        last = now;
        time += elapsed;
        draw();
      }
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (!reduceQuery.matches && !frame && !document.hidden) {
        last = 0;
        frame = window.requestAnimationFrame(tick);
      }
    };

    fit();
    draw();
    start();

    const onReduce = () => {
      if (reduceQuery.matches && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        draw();
      } else {
        start();
      }
    };

    let ro: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => {
        fit();
        draw();
      });
      ro.observe(canvas);
    }

    window.addEventListener('resize', fit);
    document.addEventListener('visibilitychange', start);
    reduceQuery.addEventListener('change', onReduce);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      ro?.disconnect();
      window.removeEventListener('resize', fit);
      document.removeEventListener('visibilitychange', start);
      reduceQuery.removeEventListener('change', onReduce);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
