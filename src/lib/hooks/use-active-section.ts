"use client";

import { useEffect, useMemo, useState } from "react";

import type { SectionId } from "@/lib/schemas";

export function useActiveSection(
  enabledIds: SectionId[],
  variant: "desktop" | "mobile",
): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  const navIds = useMemo(
    () => enabledIds.filter((id) => id !== "hero"),
    [enabledIds],
  );

  useEffect(() => {
    const els = navIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const rootMargin =
      variant === "desktop"
        ? "-30% 0px -60% 0px"
        : "-15% 0px -70% 0px";
    const threshold =
      variant === "desktop"
        ? [0.05, 0.1, 0.2]
        : [0.05, 0.12, 0.2];

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0),
          );
        const top = visible[0]?.target?.id as SectionId | undefined;
        if (top) setActive(top);
      },
      { rootMargin, threshold },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [navIds, variant]);

  return active;
}
