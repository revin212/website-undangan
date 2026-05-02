"use client";

import dynamic from "next/dynamic";

export const DeferredThemePaletteMobileFab = dynamic(
  () =>
    import("@/components/theme-palette-switcher").then((m) => ({
      default: m.ThemePaletteSwitcherMobileFab,
    })),
  { ssr: false },
);

export const DeferredToaster = dynamic(
  async () => {
    const { Toaster } = await import("@/components/ui/sonner");
    return function DeferredToasterInner() {
      return <Toaster richColors />;
    };
  },
  { ssr: false },
);
