'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './homeR3.module.css';
import { R3_SCENES } from './r3Data';
import { ArrowIcon, BrandDMarkBackup } from './R3Icons';

interface HeroMotionStageProps {
  onRunChange?: (running: boolean) => void;
  onCardTilt?: () => void;
}

export default function HeroMotionStage({ onRunChange, onCardTilt }: HeroMotionStageProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const captionRef = useRef<HTMLSpanElement | null>(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [hasField, setHasField] = useState(false);

  const engineRef = useRef<{
    change: (step: number, automatic?: boolean) => void;
    setRun: (nextRun: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { sin, cos, PI, min, max, pow, sqrt } = Math;
    const TAU = 2 * PI;
    const clamp = (x: number) => max(0, min(1, x));
    const smooth = (x: number) => x * x * (3 - 2 * x);
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let seed = 120193;
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const dust = Array.from({ length: 1950 }, () => [rand(), rand(), rand(), rand(), rand()]);
    const C = ['#678696', '#9fbfcf', '#d7e6eb', '#fcfffa', '#ff7653', '#ffd2b2'];

    let run = !reduceQuery.matches;
    let onHero = true;
    let frame = 0;
    let time = 0;
    let last = 0;
    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let unit = 60;
    let small = false;
    let px = 0;
    let py = 0;
    let aimX = 0;
    let aimY = 0;
    let scroll = 0;

    let scene = 0;
    let tide = 0;
    let priorTide = 0;
    let brand = 0;
    let priorBrand = 0;
    let brandTurn = 0;
    let amount = 1;
    let untilNext = 0;
    let cols = 358;
    let rows = 55;
    let delta = new Float32Array(0);
    let brightness = new Float32Array(0);
    let color = new Uint8Array(0);
    let model = new Float32Array(0);
    let cloud = new Float32Array(0);
    let from = new Float32Array(0);

    function modelAt(index: number) {
      const points = new Float32Array(cols * rows * 3);
      for (let j = 0, k = 0; j < cols; j++) {
        const u = j / cols;
        const a = u * TAU;
        const A = 2 + 0.84 * cos(a * 3);
        const X = A * cos(2 * a);
        const Y = A * sin(2 * a);
        const Z = 1.21 * sin(3 * a);
        const b = -2.52 * sin(3 * a);
        const dX = b * cos(2 * a) - 2 * A * sin(2 * a);
        const dY = b * sin(2 * a) + 2 * A * cos(2 * a);
        const dZ = 3.63 * cos(3 * a);
        const L = sqrt(dX * dX + dY * dY + dZ * dZ);
        const h = sqrt(dX * dX + dY * dY) || 1;
        const nx = dY / h;
        const ny = -dX / h;
        const bx = (-dZ * ny) / L;
        const by = (dZ * nx) / L;
        const bz = -h / L;

        for (let i = 0; i < rows; i++, k++) {
          const v = i / rows;
          const f = v * TAU;
          const r = 0.55 + 0.075 * cos(5 * a + f * 2) + 0.08 * sin(3 * a) + delta[k] * 0.64;
          let x = 0;
          let y = 0;
          let z = 0;

          if (index === 0) {
            const c = r * cos(f + a * 2);
            const s = r * sin(f + a * 2);
            x = X + nx * c + bx * s;
            y = Y + ny * c + by * s;
            z = Z + bz * s;
          } else if (index === 1) {
            x = (u - 0.5) * 7.2;
            z = (v - 0.5) * 5.3;
            y = 0.98 * sin(1.36 * x + 0.82 * z) + 0.44 * cos(x * 1.77 - z * 1.29) + 0.27 * z + delta[k];
          } else {
            const w = (i + 0.5) / rows;
            const fuzz = delta[k] * 0.85;
            if (u < 0.76) {
              const s = u / 0.76;
              const rad = 17 - w * 7.7;
              const tip = 2 + w * 5.5;
              if (s < 0.242) {
                x = tip + ((22 - tip) * s) / 0.242;
                y = 20 - rad;
              } else if (s > 0.758) {
                x = 22 - ((22 - tip) * (s - 0.758)) / 0.242;
                y = 20 + rad;
              } else {
                const arc = ((s - 0.242) * PI) / 0.516 - PI * 0.5;
                x = 22 + rad * cos(arc);
                y = 20 + rad * sin(arc);
              }
            } else {
              const hh = w * 12 - 6;
              const lo = 4.8 * (1 - Math.abs(hh) / 6);
              const hi = 21 + sqrt(max(0, 36 - hh * hh));
              x = lo + ((hi - lo) * (u - 0.76)) / 0.24;
              y = 20 + hh;
            }
            z = 0.33 * cos(w * PI) + 0.13 * sin(u * TAU * 3) + fuzz * 0.56;
            x = (x - 19.5) * 0.152 + fuzz * 0.09;
            y = (y - 20) * 0.152 + fuzz * 0.09;
          }

          points[3 * k] = x;
          points[3 * k + 1] = y;
          points[3 * k + 2] = z;
        }
      }
      return points;
    }

    function initialise() {
      cols = small ? 120 : 280;
      rows = small ? 20 : 42;
      const n = cols * rows;
      delta = new Float32Array(n);
      brightness = new Float32Array(n);
      color = new Uint8Array(n);
      for (let j = 0; j < n; j++) {
        const r = rand();
        delta[j] = (r < 0.76 ? 0.011 : r < 0.92 ? 0.11 : 0.8) * (rand() - 0.43);
        brightness[j] = rand();
        color[j] = j % rows === 4 || j % rows === 5 || rand() > 0.991 ? 1 : 0;
      }
      model = modelAt(scene);
      cloud = model.slice();
      from = model;
      amount = 1;
    }

    function draw() {
      if (!ctx || !width || !height) return;
      const t = time;
      ctx.clearRect(0, 0, width, height);
      const cx0 = cx + px * unit * 0.21;
      const cy0 = cy + py * unit * 0.2 + scroll * unit * 0.58;
      const glow = ctx.createRadialGradient(cx0, cy0, 0, cx0, cy0, unit * 3.8);
      glow.addColorStop(0, 'rgba(52,96,119,.28)');
      glow.addColorStop(1, 'rgba(32,57,84,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#d8efff';
      for (let j = 0; j < (small ? 220 : 960); j++) {
        const [x, y, z, a, b] = dust[j];
        const xx = (x + t * 0.007 * (z + 0.4)) % 1;
        let yy = (y - 0.5) * 0.54 + 0.47 + 0.164 * sin(6 * xx - 1.25 + 0.46 * t) + 0.035 * cos(xx * 14 + a * 5 + t * 0.62);
        if (small) yy = yy * 0.63 + 0.39;
        const size = 0.4 + 1.55 * z * z;
        ctx.globalAlpha = (0.045 + 0.38 * b * b) * (0.75 + 0.25 * cos(6 * a + t)) * (xx < 0.46 && !small ? 0.47 : 1);
        ctx.fillRect(xx * width, yy * height + scroll * 26, size, size);
      }

      ctx.globalAlpha = 1;
      const strands = small ? 2 : 4;
      for (let lane = 0; lane < strands; lane++) {
        const phase = lane * 0.045;
        ctx.fillStyle = lane === 1 ? '#ffc1aa' : '#bbdcee';
        for (let j = 0; j < (small ? 140 : 260); j++) {
          const f = j / (small ? 140 : 260);
          const dx = f * width;
          const dy =
            height *
              ((small ? 0.759 : 0.55) +
                0.15 * sin(f * 5.4 + phase * 5 + t * 0.28) +
                0.043 * cos(8.5 * f + t * 0.59) * sin(f * 6 + phase * 3) +
                0.032 * sin(3 * f + phase + t * 0.38)) +
            scroll * 17;
          const dot = dust[j + lane * 300];
          ctx.globalAlpha =
            (0.025 + 0.16 * dot[3] + 0.2 * pow(0.5 + 0.5 * sin(f * 18 + phase * 3 - t * 1.2), 12)) *
            (small ? 0.58 : f < 0.42 ? 0.38 : 1);
          const d = (0.26 + 1.58 * dot[0]) * (small ? 0.66 : 1);
          ctx.fillRect(dx + (dot[1] - 0.5) * 5, dy + (dot[2] - 0.5) * lane * 6, d, d);
        }
      }

      ctx.globalAlpha = 1;
      const m = smooth(amount);
      tide = priorTide * (1 - m) + (scene === 1 ? m : 0);
      brand = priorBrand * (1 - m) + (scene === 2 ? m : 0);
      const ax = (0.24 + 0.26 * sin(t * 0.41) + scroll * 0.32) * (1 - brand) + 0.115 * brand * cos(t * 1.07) + py * 0.24;
      const ay = 0.32 * sin(t * 0.74) + px * 0.36;
      const az = -0.61 + 0.186 * t + px * 0.05;
      const flat = brand * 0.065 * sin(t * 0.94);
      const rz = (az - brandTurn) * (1 - brand) + flat * brand;
      const sx = sin(ax);
      const qx = cos(ax);
      const sy = sin(ay);
      const qy = cos(ay);
      const sz = sin(rz);
      const qz = cos(rz);
      const size0 = max(0.72, min(1.34, unit / 97));
      const n = brightness.length;
      let lastCol = -1;

      for (let k = 0; k < n; k++) {
        const j = 3 * k;
        const r = brightness[k];
        if (amount < 1) {
          const offset = sin(m * PI) * delta[k] * 2.2;
          cloud[j] = from[j] + (model[j] - from[j]) * m + offset;
          cloud[j + 1] = from[j + 1] + (model[j + 1] - from[j + 1]) * m - offset;
          cloud[j + 2] = from[j + 2] + (model[j + 2] - from[j + 2]) * m;
        } else if (cloud[j] !== model[j] || cloud[j + 1] !== model[j + 1] || cloud[j + 2] !== model[j + 2]) {
          cloud[j] = model[j];
          cloud[j + 1] = model[j + 1];
          cloud[j + 2] = model[j + 2];
        }

        let x = cloud[j];
        let y = cloud[j + 1];
        let z = cloud[j + 2];
        const wave = sin(x * 2 + y * 1.5 + t * 1.65);
        const mix = tide;
        y += wave * (0.102 + mix * 0.58) * (1 - 0.85 * brand) + brand * 0.091 * sin(t * 1.27);
        z += 0.17 * cos(y * 2.1 + t * 1.35 + x);

        const y1 = y * qx - z * sx;
        const z1 = y * sx + z * qx;
        const x1 = x * qy - z1 * sy;
        const depth = x * sy + z1 * qy;
        const scale = (unit * 12) / (12 - depth);
        const xx = cx0 + scale * ((x1 * qz - y1 * sz) * (1 - mix) + x1 * mix);
        const yy = cy0 + scale * ((x1 * sz + y1 * qz) * (1 - mix) + y1 * mix);
        const near = clamp(0.54 + 0.244 * depth);
        const light = 0.57 * near + 0.43 * r;
        const pulse = sin((k / rows) * 0.091 - 2.6 * t);
        const hot = brand > 0.5 ? k >= n * 0.76 || (pulse > 0.955 && k % rows < 6) : Boolean(color[k] && pulse > -0.65);
        const s = size0 * (0.5 + 1.15 * near + 0.72 * r * r) * (hot ? 1.3 : 1);
        let c = hot ? (r > 0.88 ? 5 : 4) : light < 0.32 ? 0 : light < 0.54 ? 1 : light < 0.76 ? 2 : 3;
        if (brand > 0.5 && k >= n * 0.76) c = 4;
        if (c !== lastCol) {
          ctx.fillStyle = C[c];
          lastCol = c;
        }
        ctx.globalAlpha = min(1, (0.16 + 0.76 * near) * (0.35 + 0.79 * r) * (0.92 + 0.25 * pulse) + (hot ? 0.33 : 0) + brand * 0.095);
        ctx.fillRect(xx - s / 2, yy - s / 2, s, s);
        if (r > 0.982 && near > 0.69) {
          ctx.globalAlpha = 0.12;
          ctx.fillRect(xx - 1.2 * s, yy - 1.2 * s, s * 2.4, s * 2.4);
        }
      }
      ctx.globalAlpha = 1;
    }

    function fit() {
      if (!canvas || !ctx) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = min(window.devicePixelRatio || 1, 1.6, 2000 / r.width);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      width = r.width;
      height = r.height;
    }

    function resize() {
      const was = small;
      fit();
      small = width <= 740;
      cx = width * (small ? 0.5 : 0.711);
      cy = height * (small ? 0.757 : 0.45);

      const actionsEl = hero?.querySelector('[data-hero-actions]');
      const actionBottom = actionsEl && hero ? actionsEl.getBoundingClientRect().bottom - hero.getBoundingClientRect().top : height * 0.48;
      unit = small ? min(0.139 * width, (height - actionBottom - 52) / 6.8) : min(0.0725 * width, 0.09 * height);
      if (small) {
        cy = (actionBottom + height - 75) * 0.5;
        unit = min(0.122 * width, max(25, (height - actionBottom - 106) / 7.6));
      }
      if (was !== small || delta.length === 0) initialise();
      draw();
    }

    function play() {
      if (run && !frame && !document.hidden && onHero) {
        last = 0;
        frame = window.requestAnimationFrame(tick);
      }
    }

    function change(step: number, automatic = false) {
      untilNext = 0;
      priorBrand = brand;
      priorTide = tide;
      const prevScene = scene;
      scene = (scene + step + 3) % 3;
      if (scene === 2 || prevScene === 2) {
        brandTurn = TAU * Math.round((-0.61 + 0.186 * time + 0.05 * px) / TAU);
      }
      from = cloud.slice();
      model = modelAt(scene);
      amount = run ? 0 : 1;
      setSceneIndex(scene);
      if (run && captionRef.current?.animate) {
        captionRef.current.animate(
          [
            { opacity: 0.4, transform: 'translateY(4px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 400 }
        );
      }
      if (!automatic && !run) {
        setRun(true);
      }
      draw();
    }

    function setRun(nextRun: boolean) {
      run = nextRun;
      setIsRunning(nextRun);
      onRunChange?.(nextRun);
      if (!run) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        amount = 1;
        scroll = 0;
        untilNext = 0;
        draw();
      } else {
        play();
      }
    }

    function tick(now: number) {
      frame = 0;
      if (!run || document.hidden || !onHero) return;
      if (!last || now - last >= (small ? 31 : 20)) {
        const elapsed = last ? min(0.35, (now - last) * 0.001) : 0.016;
        const d = min(0.09, elapsed);
        last = now;
        time += d;
        untilNext += elapsed;
        if (untilNext >= 5.8) change(1, true);
        px += (aimX - px) * 0.07;
        py += (aimY - py) * 0.07;
        amount = min(1, amount + d * 0.92);
        draw();
      }
      frame = window.requestAnimationFrame(tick);
    }

    let scrollPending = 0;
    function syncScroll() {
      scrollPending = 0;
      const box = hero?.getBoundingClientRect();
      const h = window.innerHeight || 800;
      if (box) {
        onHero = box.bottom > 0 && box.top < h;
        scroll = run && height ? clamp(window.scrollY / height) : 0;
      }
      onCardTilt?.();
      play();
    }

    const onScroll = () => {
      if (!scrollPending) scrollPending = window.requestAnimationFrame(syncScroll);
    };

    const onReduceChange = () => setRun(!reduceQuery.matches);
    const onVisibility = () => play();
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !width || !height) return;
      aimX = (e.clientX / width) * 2 - 1;
      aimY = ((e.clientY + window.scrollY) / height) * 2 - 1;
    };
    const onPointerLeave = () => {
      aimX = 0;
      aimY = 0;
    };

    let startAt: Touch | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      startAt = e.touches.length === 1 && !target?.closest('a,button') ? e.touches[0] : null;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const end = e.changedTouches[0];
      if (!startAt || !end) return;
      const dx = end.clientX - startAt.clientX;
      const dy = end.clientY - startAt.clientY;
      startAt = null;
      if (Math.abs(dx) > 58 && Math.abs(dx) > 2 * Math.abs(dy)) {
        change(dx > 0 ? -1 : 1);
      }
    };

    engineRef.current = { change, setRun };
    initialise();
    resize();
    setRun(run);
    setHasField(true);
    document.fonts?.ready.then(resize);

    let ro: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(resize);
      ro.observe(hero);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('focus', play);
    document.addEventListener('visibilitychange', onVisibility);
    reduceQuery.addEventListener('change', onReduceChange);
    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', onPointerLeave);
    hero.addEventListener('touchstart', onTouchStart, { passive: true });
    hero.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (scrollPending) window.cancelAnimationFrame(scrollPending);
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('focus', play);
      document.removeEventListener('visibilitychange', onVisibility);
      reduceQuery.removeEventListener('change', onReduceChange);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      hero.removeEventListener('touchstart', onTouchStart);
      hero.removeEventListener('touchend', onTouchEnd);
    };
  }, [onCardTilt, onRunChange]);

  const motionTitle = isRunning ? 'Pause animation' : 'Play animation';

  return (
    <div ref={heroRef} className={`${styles.hero} ${hasField ? styles.hasField : styles.noField}`} id="hero-stage">
      <div className={styles.backup} aria-hidden="true">
        <BrandDMarkBackup />
      </div>
      <canvas ref={canvasRef} id="silk" className={styles.silkCanvas} aria-hidden="true" />
      <div className={`${styles.shell} ${styles.stage}`}>
        <div className={styles.intro}>
          <h1 aria-label="Build AI products with our engineers.">
            <span>
              <b>
                Build <em>AI</em>
              </b>
            </span>
            <span className={styles.h1Line2}>
              <b>Products</b>
            </span>
            <span className={styles.h1Line3}>
              <b>
                With <em>our</em>
              </b>
            </span>
            <span className={styles.h1Line4}>
              <b>
                Engineers<i>.</i>
              </b>
            </span>
          </h1>
          <p>
            We help founders launch a first product and mentor learners as they write, test and review code.
          </p>
          <div className={styles.heroactions} data-hero-actions>
            <a className={styles.cta} href="#studio">
              <span>Explore the studio</span>
              <ArrowIcon className={`${styles.ico} ${styles.down}`} />
            </a>
            <a href="#programmes" className={styles.under}>
              Explore programmes
            </a>
          </div>
        </div>

        <div className={styles.scene} role="group" aria-label="DBERT in motion">
          <div className={styles.caption}>
            <span ref={captionRef} id="scene-name" className={styles.sceneName}>
              {R3_SCENES[sceneIndex].name}
            </span>
          </div>
          <button
            type="button"
            id="prev"
            className={styles.sceneBtn}
            aria-label="Previous DBERT scene"
            onClick={() => engineRef.current?.change(-1)}
          >
            <ArrowIcon className={`${styles.ico} ${styles.back}`} />
          </button>
          <button
            type="button"
            id="next"
            className={styles.sceneBtn}
            aria-label="Next DBERT scene"
            onClick={() => engineRef.current?.change(1)}
          >
            <ArrowIcon className={styles.ico} />
          </button>
          <button
            type="button"
            id="motion"
            className={`${styles.sceneBtn} ${styles.motionBtn}`}
            aria-label={motionTitle}
            title={motionTitle}
            onClick={() => engineRef.current?.setRun(!isRunning)}
          >
            {isRunning ? (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M6 4v12m8-12v12" fill="none" stroke="currentColor" strokeWidth="2.3" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 3L17 10 5 17Z" fill="currentColor" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
