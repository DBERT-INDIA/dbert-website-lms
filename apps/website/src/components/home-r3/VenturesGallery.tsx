'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './homeR3.module.css';
import { R3_PROJECTS } from './r3Data';
import { OutIcon } from './R3Icons';

function ProjectDiagramSvg({ projectId }: { projectId: number }) {
  const { bookLayers, clockTicks, coinBars, stacksLeft, stacksRight } = useMemo(() => {
    const bl = Array.from({ length: 6 }, (_, j) => ({
      d: `M88 ${170 + j * 4}l192 92 192-92v9l-192 92-192-92Z`,
      opacity: 0.32 + j * 0.083,
      t: j * 9,
    }));

    const pageLayers = Array.from({ length: 11 }, (_, j) => {
      const d = j * 4;
      return {
        d: `M0 256 Q34 ${202 - d / 2} 81 ${199 - d * 1.25} L189 ${141 - d} L94 ${97 - d} Q34 ${108 - d} 0 157 Z`,
        opacity: 0.24 + 0.071 * j,
        j,
      };
    });

    const pageLines = Array.from({ length: 5 }, (_, j) => ({
      d: `M${22 + j * 14} ${157 - 8 * j}l75 36`,
      j,
    }));

    const ticks = Array.from({ length: 60 }, (_, i) => {
      const a = (Math.PI * i) / 30;
      const s = Math.sin(a);
      const c = Math.cos(a);
      const z = i % 5 ? 117 : 111;
      return {
        d: `M${280 + 123 * c} ${184 + 123 * s}L${280 + z * c} ${184 + z * s}`,
        t: Math.min(550, (3 + i) * 9),
      };
    });

    const bars = Array.from({ length: 6 }, (_, j) => ({
      d: `M${219 + j * 21} ${222 - j * 7}v${13 + j * 2}h10v-${13 + j * 2}Z`,
      t: Math.min(550, (66 + j) * 9),
    }));

    const sLeft = Array.from({ length: 7 }, (_, i) => {
      const y = 242 - i * 14;
      return {
        d: `M95 ${y}l97 -48 97 48 -97 48Z M95 ${y}v9l97 48 97-48v-9`,
        opacity: 0.38 + i * 0.1,
        t: Math.min(550, i * 9),
      };
    });

    const sRight = Array.from({ length: 4 }, (_, i) => {
      const y = 242 - i * 14;
      return {
        d: `M271 ${y}l97 -48 97 48 -97 48Z M271 ${y}v9l97 48 97-48v-9`,
        opacity: 0.59 + i * 0.1,
        t: Math.min(550, (7 + i) * 9),
      };
    });

    return {
      bookLayers: { base: bl, pageLayers, pageLines },
      clockTicks: ticks,
      coinBars: bars,
      stacksLeft: sLeft,
      stacksRight: sRight,
    };
  }, []);

  return (
    <svg id="diagram" key={projectId} viewBox="0 0 560 368">
      <g className={styles.sheetGuide}>
        <path d="M32 184H528 M280 16V352 M75 283L481 82 M76 82L481 283" />
      </g>

      {projectId === 0 && (
        <>
          {bookLayers.base.map((item, idx) => (
            <path
              key={idx}
              className={styles.sheetInk}
              pathLength={1}
              style={{ '--t': `${item.t}ms` } as React.CSSProperties}
              d={item.d}
              opacity={item.opacity}
            />
          ))}
          {[1, -1].map((scaleX, sideIdx) => (
            <g key={scaleX} transform={`translate(280 0) scale(${scaleX} 1)`}>
              {bookLayers.pageLayers.map((p) => (
                <path
                  key={`pl-${p.j}`}
                  className={styles.sheetInk}
                  pathLength={1}
                  style={{ '--t': `${Math.min(550, (6 + sideIdx * 16 + p.j) * 9)}ms` } as React.CSSProperties}
                  d={p.d}
                  opacity={p.opacity}
                />
              ))}
              {bookLayers.pageLines.map((l) => (
                <path
                  key={`ln-${l.j}`}
                  className={styles.sheetInk}
                  pathLength={1}
                  style={{ '--t': `${Math.min(550, (17 + sideIdx * 16 + l.j) * 9)}ms` } as React.CSSProperties}
                  d={l.d}
                  opacity={0.6}
                />
              ))}
            </g>
          ))}
          <g className={styles.sheetAccent}>
            <path
              className={styles.sheetInk}
              pathLength={1}
              style={{ '--t': '342ms' } as React.CSSProperties}
              d="M280 257V156 M244 108L280 89 316 108 280 127Z M244 108V68L280 49 316 68V108 M244 68L280 87 316 68M280 87V127"
            />
            <circle
              className={styles.sheetInk}
              pathLength={1}
              style={{ '--t': '420ms' } as React.CSSProperties}
              cx="280"
              cy="256"
              r="3"
            />
          </g>
        </>
      )}

      {projectId === 1 && (
        <>
          <circle className={styles.sheetInk} pathLength={1} style={{ '--t': '0ms' } as React.CSSProperties} cx="280" cy="184" r="133" />
          <circle className={styles.sheetInk} pathLength={1} style={{ '--t': '11ms' } as React.CSSProperties} cx="280" cy="184" r="124" />
          <circle className={styles.sheetInk} pathLength={1} style={{ '--t': '22ms' } as React.CSSProperties} cx="280" cy="184" r="110" />
          <g className={styles.sheetSpin}>
            {clockTicks.map((tick, idx) => (
              <path
                key={idx}
                className={styles.sheetInk}
                pathLength={1}
                style={{ '--t': `${tick.t}ms` } as React.CSSProperties}
                d={tick.d}
              />
            ))}
          </g>
          <g className={styles.sheetAccent}>
            <path className={styles.sheetInk} pathLength={1} style={{ '--t': '550ms' } as React.CSSProperties} d="M280 104V184L344 221" />
            <circle className={styles.sheetInk} pathLength={1} style={{ '--t': '420ms' } as React.CSSProperties} cx="280" cy="184" r="7" />
          </g>
          {coinBars.map((bar, idx) => (
            <path
              key={idx}
              className={styles.sheetInk}
              pathLength={1}
              style={{ '--t': `${bar.t}ms` } as React.CSSProperties}
              d={bar.d}
              opacity={0.6}
            />
          ))}
          <g transform="rotate(-17 280 184)">
            <path
              className={styles.sheetInk}
              pathLength={1}
              style={{ '--t': '550ms' } as React.CSSProperties}
              d="M79 184 C79 248 481 248 481 184 M79 184 Q79 154 152 144 M481 184 Q481 154 406 144"
            />
            <g className={styles.sheetAccent}>
              <circle className={styles.sheetInk} pathLength={1} style={{ '--t': '420ms' } as React.CSSProperties} cx="79" cy="184" r="5" />
              <circle className={styles.sheetInk} pathLength={1} style={{ '--t': '420ms' } as React.CSSProperties} cx="481" cy="184" r="5" />
            </g>
          </g>
        </>
      )}

      {projectId === 2 && (
        <>
          {stacksLeft.map((coin, idx) => (
            <path
              key={`l-${idx}`}
              className={styles.sheetInk}
              pathLength={1}
              style={{ '--t': `${coin.t}ms` } as React.CSSProperties}
              d={coin.d}
              opacity={coin.opacity}
            />
          ))}
          {stacksRight.map((coin, idx) => (
            <path
              key={`r-${idx}`}
              className={styles.sheetInk}
              pathLength={1}
              style={{ '--t': `${coin.t}ms` } as React.CSSProperties}
              d={coin.d}
              opacity={coin.opacity}
            />
          ))}
          <g className={styles.sheetAccent}>
            <path
              className={styles.sheetInk}
              pathLength={1}
              style={{ '--t': '99ms' } as React.CSSProperties}
              d="M193 135V87H365V169M350 154L365 169 380 154"
            />
            <circle className={styles.sheetInk} pathLength={1} style={{ '--t': '132ms' } as React.CSSProperties} cx="193" cy="146" r="6" />
            <circle className={styles.sheetInk} pathLength={1} style={{ '--t': '143ms' } as React.CSSProperties} cx="365" cy="192" r="6" />
          </g>
        </>
      )}
    </svg>
  );
}

export default function VenturesGallery({ isMoving }: { isMoving: boolean }) {
  const [selectedId, setSelectedId] = useState(0);
  const storyRef = useRef<HTMLDivElement | null>(null);
  const project = R3_PROJECTS[selectedId];

  const selectProject = (id: number) => {
    if (id === selectedId) return;
    setSelectedId(id);
    if (isMoving && storyRef.current?.animate) {
      storyRef.current.animate(
        [
          { opacity: 0.38, transform: 'translateY(7px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 420, easing: 'cubic-bezier(.2,.65,.25,1)' }
      );
    }
  };

  return (
    <section className={`${styles.gallery} ${styles.shell}`} id="ventures" aria-labelledby="venture-title">
      <div className={styles.galleryHead}>
        <div className={styles.overline}>Studio projects</div>
        <h2 className={styles.focus} id="venture-title">
          What we’ve built
        </h2>
      </div>

      <div className={styles.showcase}>
        <div className={styles.sheet} role="img" aria-label={project.ariaLabel}>
          <span className={styles.plate}>{project.plate}</span>
          <ProjectDiagramSvg projectId={project.id} />
          <span className={styles.dim}>{project.dim}</span>
        </div>

        <div className={styles.stories}>
          <div className={styles.list} role="group" aria-label="Select a project">
            {R3_PROJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                data-project={item.id}
                aria-pressed={selectedId === item.id}
                onClick={() => selectProject(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div ref={storyRef} id="story" aria-live="polite">
            <h3>{project.heading}</h3>
            <p>{project.body}</p>
            <Link className={styles.textlink} href={`/startups/portfolio/${project.slug}`}>
              <span>Explore {project.name}</span>
              <OutIcon className={styles.ico} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
