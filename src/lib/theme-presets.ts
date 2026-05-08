import { z } from "zod";

export const THEME_PRESET_IDS = [
  "modernSage",
  "midnightLilac",
  "coastalBlue",
  "softBloom",
  "clayUmber",
  "noirEmerald",
  "deepSapphire",
] as const;

export type ThemePresetId = (typeof THEME_PRESET_IDS)[number];

export const DEFAULT_THEME_PRESET: ThemePresetId = "deepSapphire";

export const themePresetSchema = z.enum(THEME_PRESET_IDS);

export const THEME_PRESETS: ReadonlyArray<{
  id: ThemePresetId;
  label: string;
  className: string;
  swatch: string;
}> = [
  {
    id: "modernSage",
    label: "Sage Modern",
    className: "theme-modernSage",
    swatch: "linear-gradient(135deg, oklch(0.55 0.09 145), oklch(0.85 0.04 155))",
  },
  {
    id: "midnightLilac",
    label: "Midnight Lilac",
    className: "theme-midnightLilac",
    swatch: "linear-gradient(135deg, oklch(0.22 0.05 285), oklch(0.65 0.14 305))",
  },
  {
    id: "coastalBlue",
    label: "Coastal Blue",
    className: "theme-coastalBlue",
    swatch: "linear-gradient(135deg, oklch(0.45 0.12 235), oklch(0.78 0.08 210))",
  },
  {
    id: "softBloom",
    label: "Soft Bloom",
    className: "theme-softBloom",
    swatch: "linear-gradient(135deg, oklch(0.58 0.11 350), oklch(0.88 0.05 15))",
  },
  {
    id: "clayUmber",
    label: "Clay Umber",
    className: "theme-clayUmber",
    swatch: "linear-gradient(135deg, oklch(0.50 0.14 45), oklch(0.82 0.08 70))",
  },
  {
    id: "noirEmerald",
    label: "Noir Emerald",
    className: "theme-noirEmerald",
    swatch: "linear-gradient(135deg, oklch(0.22 0.03 160), oklch(0.66 0.14 160))",
  },
  {
    id: "deepSapphire",
    label: "Deep Sapphire",
    className: "theme-deepSapphire",
    swatch: "linear-gradient(135deg, oklch(0.22 0.04 250), oklch(0.70 0.14 245))",
  },
];

export const THEME_CLASS_NAMES = THEME_PRESETS.map((p) => p.className);

export function presetIdToClassName(preset: ThemePresetId): string {
  const found = THEME_PRESETS.find((p) => p.id === preset);
  return found?.className ?? "theme-deepSapphire";
}

export function isThemePresetId(value: string): value is ThemePresetId {
  return (THEME_PRESET_IDS as readonly string[]).includes(value);
}

export function storageKeyForPalette(slug: string) {
  return `undangan:palette:${slug}`;
}
