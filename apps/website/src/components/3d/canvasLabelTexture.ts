'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import * as THREE from 'three';

export interface PlateDrawOptions {
  width?: number;
  height?: number;
  bg?: string;
  border?: string;
  eyebrow?: string;
  eyebrowColor?: string;
  title: string;
  subtitle?: string;
  rows?: { label: string; value: string; accent?: boolean }[];
  footerLeft?: string;
  footerRight?: string;
  accentBar?: boolean;
  badge?: string;
  compact?: boolean;
  fontScale?: number;
}

const subscribeNoop = () => () => {};
export function useClientMounted(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 2
): number {
  const words = text.split(/\s+/);
  let line = '';
  let lineCount = 0;
  let curY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      lineCount += 1;
      if (lineCount >= maxLines) {
        let truncated = line;
        while (ctx.measureText(`${truncated}…`).width > maxWidth && truncated.length > 0) {
          truncated = truncated.slice(0, -1);
        }
        ctx.fillText(`${truncated}…`, x, curY);
        return curY + lineHeight;
      }
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

/**
 * Draws crisp architectural paper/ink telemetry directly onto an HTMLCanvasElement.
 */
export function drawPlateToCanvas(canvas: HTMLCanvasElement, opts: PlateDrawOptions): void {
  const w = opts.width ?? 1280;
  const h = opts.height ?? 740;
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // R3 Studio Dark Blueprint Plate (#0d171b / #101a1f)
  const rawBg = (opts.bg || '').toLowerCase();
  const resolvedBg = !rawBg || rawBg === '#ffffff' || rawBg === '#f8fafc' ? '#0d171b' : opts.bg!;
  ctx.fillStyle = resolvedBg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top slate header tint band
  ctx.fillStyle = 'rgba(21, 32, 37, 0.72)';
  ctx.fillRect(0, 0, w, Math.round(h * 0.15));

  // Crisp precision hairline frame
  const rawBorder = (opts.border || '').toLowerCase();
  ctx.strokeStyle = rawBorder === '#b93815' ? '#ff694b' : '#3a4547';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // Optional R3 Coral status edge
  if (opts.accentBar) {
    ctx.fillStyle = '#ff694b';
    ctx.fillRect(20, 20, 14, h - 40);
  }

  const baseScale = w / 1024;
  const scale = baseScale * (opts.fontScale ?? 1);
  const padX = (opts.accentBar ? 68 : 52) * baseScale;
  const rightMargin = 52 * baseScale;
  const contentW = w - padX - rightMargin;
  let curY = (opts.compact ? 62 : 84) * baseScale;

  // Optional top-right verified stamp
  if (opts.badge) {
    ctx.font = `600 ${Math.round(19 * scale)}px "JetBrains Mono", ui-monospace, monospace`;
    const bm = ctx.measureText(opts.badge);
    const bw = bm.width + 26 * baseScale;
    const bh = 36 * scale;
    const bx = w - rightMargin - bw;
    const by = curY - 26 * scale;
    ctx.fillStyle = 'rgba(255, 105, 75, 0.14)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#ff694b';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = '#ff8a6c';
    ctx.fillText(opts.badge, bx + 13 * baseScale, curY - 1 * scale);
  }

  // Eyebrow
  if (opts.eyebrow) {
    ctx.fillStyle = opts.eyebrowColor ?? '#ff8a6c';
    ctx.font = `600 ${Math.round(22 * scale)}px "JetBrains Mono", ui-monospace, Menlo, monospace`;
    ctx.fillText(opts.eyebrow, padX, curY);
    curY += (opts.compact ? 42 : 56) * scale;
  }

  // Title
  ctx.fillStyle = '#f0f7eb';
  ctx.font = `600 ${Math.round((opts.compact ? 35 : 46) * scale)}px "Space Grotesk", system-ui, -apple-system, sans-serif`;
  curY = wrapText(
    ctx,
    opts.title,
    padX,
    curY,
    contentW,
    Math.round((opts.compact ? 43 : 56) * scale),
    2
  );

  // Subtitle
  if (opts.subtitle) {
    curY += 6 * scale;
    ctx.fillStyle = '#c3cdca';
    ctx.font = `400 ${Math.round((opts.compact ? 23 : 27) * scale)}px "Space Grotesk", system-ui, -apple-system, sans-serif`;
    curY = wrapText(
      ctx,
      opts.subtitle,
      padX,
      curY,
      contentW,
      Math.round((opts.compact ? 31 : 37) * scale),
      2
    );
  }

  // Telemetry Rows
  if (opts.rows && opts.rows.length > 0) {
    curY += 16 * scale;
    ctx.fillStyle = 'rgba(169, 201, 216, 0.22)';
    ctx.fillRect(padX, curY, contentW, 2);
    curY += 44 * scale;

    for (const row of opts.rows) {
      ctx.fillStyle = '#9fb3af';
      ctx.font = `500 ${Math.round(22 * scale)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.fillText(row.label, padX, curY);

      ctx.fillStyle = row.accent ? '#ff8a6c' : '#f0f7eb';
      ctx.font = `600 ${Math.round(22 * scale)}px "JetBrains Mono", ui-monospace, monospace`;
      const valMetrics = ctx.measureText(row.value);
      ctx.fillText(row.value, w - rightMargin - valMetrics.width, curY);
      curY += 48 * scale;
    }
  }

  // Footer
  if (opts.footerLeft || opts.footerRight) {
    const footerY = h - 44 * baseScale;
    ctx.fillStyle = 'rgba(169, 201, 216, 0.22)';
    ctx.fillRect(padX, footerY - 32 * scale, contentW, 2);

    if (opts.footerLeft) {
      ctx.fillStyle = '#9fb3af';
      ctx.font = `500 ${Math.round(20 * scale)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.fillText(opts.footerLeft, padX, footerY);
    }
    if (opts.footerRight) {
      ctx.fillStyle = '#f0f7eb';
      ctx.font = `600 ${Math.round(20 * scale)}px "JetBrains Mono", ui-monospace, monospace`;
      const rMetrics = ctx.measureText(opts.footerRight);
      ctx.fillText(opts.footerRight, w - rightMargin - rMetrics.width, footerY);
    }
  }
}

/**
 * Allocates a persistent 2K LinearFilter CanvasTexture updated in-place across React StrictMode.
 */
export function createPersistentPlateTexture(opts: PlateDrawOptions): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  drawPlateToCanvas(canvas, opts);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lightweight neutral radial shadow texture rendered on frame 1 with zero FBO cost.
 */
export function createSoftFloorShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 250);
    grad.addColorStop(0, 'rgba(17, 24, 39, 0.24)');
    grad.addColorStop(0.55, 'rgba(17, 24, 39, 0.10)');
    grad.addColorStop(1, 'rgba(17, 24, 39, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * React-19 StrictMode-safe hook that creates, binds, updates, and disposes
 * a crisp 2K LinearFilter CanvasTexture directly on a MeshBasicMaterial ref.
 */
export function usePlateMaterialRef(opts: PlateDrawOptions) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const optsKey = JSON.stringify(opts);

  useEffect(() => {
    const mat = matRef.current;
    if (!mat) return;
    const parsed = JSON.parse(optsKey) as PlateDrawOptions;
    const tex = createPersistentPlateTexture(parsed);
    mat.map = tex;
    mat.needsUpdate = true;
    return () => {
      mat.map = null;
      tex.dispose();
    };
  }, [optsKey]);

  return matRef;
}
