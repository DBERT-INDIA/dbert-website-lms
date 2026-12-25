'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useColorMode } from './ColorModeProvider';
import styles from './ThemeToggle.module.css';

interface ThemeToggleProps {
  compactOnMobile?: boolean;
  fullWidth?: boolean;
}

/**
 * Accessible Daylight / Nightlight mode switcher.
 */
export default function ThemeToggle({
  compactOnMobile = true,
  fullWidth = false,
}: ThemeToggleProps) {
  const { mode, mounted, toggleMode } = useColorMode();

  const isDaylight = mode === 'daylight';
  const nextLabel = isDaylight ? 'Nightlight' : 'Daylight';
  const ariaLabel = mounted
    ? `Switch to ${nextLabel} mode`
    : 'Toggle Daylight or Nightlight mode';

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={ariaLabel}
      aria-pressed={!isDaylight}
      title={ariaLabel}
      className={`${styles.toggleBtn}${compactOnMobile ? ` ${styles.compactMobile}` : ''}${fullWidth ? ` ${styles.fullWidth}` : ''}`}
    >
      <span className={styles.iconWrap} aria-hidden="true">
        {isDaylight ? <Moon size={15} /> : <Sun size={15} />}
      </span>
      <span className={styles.label}>{nextLabel}</span>
    </button>
  );
}
