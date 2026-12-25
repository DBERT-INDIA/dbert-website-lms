'use client';

import React, { createContext, useCallback, useContext, useState, useSyncExternalStore } from 'react';
import { trackEvent } from '@/lib/analytics';

export type ColorMode = 'daylight' | 'nightlight';

export const COLOR_MODE_STORAGE_KEY = 'dbert_color_mode';
export const DEFAULT_COLOR_MODE: ColorMode = 'nightlight';

interface ColorModeContextValue {
  mode: ColorMode;
  mounted: boolean;
  setMode: (mode: ColorMode) => void;
  toggleMode: () => void;
}

const ColorModeContext = createContext<ColorModeContextValue>({
  mode: DEFAULT_COLOR_MODE,
  mounted: false,
  setMode: () => {},
  toggleMode: () => {},
});

function readStoredMode(): ColorMode {
  if (typeof window === 'undefined') return DEFAULT_COLOR_MODE;
  try {
    const attr = document.documentElement.getAttribute('data-color-mode');
    if (attr === 'daylight' || attr === 'nightlight') return attr;
    const saved = window.localStorage.getItem(COLOR_MODE_STORAGE_KEY);
    if (saved === 'daylight' || saved === 'nightlight') return saved;
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
  return DEFAULT_COLOR_MODE;
}

const subscribeNoop = () => () => {};

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [overrideMode, setOverrideMode] = useState<ColorMode | null>(null);
  const mode: ColorMode = mounted ? (overrideMode ?? readStoredMode()) : DEFAULT_COLOR_MODE;

  const setMode = useCallback((nextMode: ColorMode) => {
    setOverrideMode(nextMode);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-color-mode', nextMode);
    }
    try {
      window.localStorage.setItem(COLOR_MODE_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage access errors.
    }
    trackEvent('color_mode_toggle', { mode: nextMode });
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === 'daylight' ? 'nightlight' : 'daylight');
  }, [mode, setMode]);

  return (
    <ColorModeContext.Provider value={{ mode, mounted, setMode, toggleMode }}>
      {children}
    </ColorModeContext.Provider>
  );
}

export function useColorMode() {
  return useContext(ColorModeContext);
}
