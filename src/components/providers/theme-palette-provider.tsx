"use client";

import * as React from "react";

import {
  isThemePresetId,
  presetIdToClassName,
  storageKeyForPalette,
  THEME_CLASS_NAMES,
  type ThemePresetId,
} from "@/lib/theme-presets";

type ThemePaletteContextValue = {
  preset: ThemePresetId;
  setPreset: (id: ThemePresetId) => void;
  switcherEnabled: boolean;
};

const ThemePaletteContext = React.createContext<ThemePaletteContextValue | null>(
  null,
);

export function useThemePalette() {
  const ctx = React.useContext(ThemePaletteContext);
  if (!ctx) {
    throw new Error("useThemePalette must be used within ThemePaletteProvider");
  }
  return ctx;
}

function applyHtmlTheme(preset: ThemePresetId) {
  const root = document.documentElement;
  for (const c of THEME_CLASS_NAMES) {
    root.classList.remove(c);
  }
  root.classList.add(presetIdToClassName(preset));
}

function getPresetFromQueryString(): ThemePresetId | null {
  const params = new URLSearchParams(window.location.search);
  // Support typo param `pallete` (requested) and canonical `palette`.
  const raw = params.get("pallete") ?? params.get("palette");
  if (!raw || !isThemePresetId(raw)) return null;
  return raw;
}

export function ThemePaletteProvider({
  children,
  defaultPreset,
  switcherEnabled,
  slug,
}: {
  children: React.ReactNode;
  defaultPreset: ThemePresetId;
  switcherEnabled: boolean;
  slug: string;
}) {
  const [preset, setPresetState] = React.useState<ThemePresetId>(defaultPreset);

  React.useLayoutEffect(() => {
    const fromQuery = getPresetFromQueryString();

    if (!switcherEnabled) {
      const lockedPreset = fromQuery ?? defaultPreset;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync preset on mount when palette switcher is off
      setPresetState(lockedPreset);
      applyHtmlTheme(lockedPreset);
      return;
    }

    const key = storageKeyForPalette(slug);
    let next: ThemePresetId = fromQuery ?? defaultPreset;
    try {
      if (!fromQuery) {
        const raw = localStorage.getItem(key);
        if (raw && isThemePresetId(raw)) next = raw;
      } else {
        localStorage.setItem(key, fromQuery);
      }
    } catch {
      /* ignore */
    }
    setPresetState(next);
    applyHtmlTheme(next);
  }, [defaultPreset, switcherEnabled, slug]);

  const setPreset = React.useCallback(
    (id: ThemePresetId) => {
      if (!switcherEnabled) return;
      setPresetState(id);
      applyHtmlTheme(id);
      try {
        localStorage.setItem(storageKeyForPalette(slug), id);
      } catch {
        /* ignore */
      }
    },
    [switcherEnabled, slug],
  );

  const value = React.useMemo(
    () => ({ preset, setPreset, switcherEnabled }),
    [preset, setPreset, switcherEnabled],
  );

  return (
    <ThemePaletteContext.Provider value={value}>
      {children}
    </ThemePaletteContext.Provider>
  );
}
