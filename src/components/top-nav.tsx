"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type { InvitationConfig, SectionsConfig, SectionId } from "@/lib/schemas";
import { ThemePaletteSwitcherDesktop } from "@/components/theme-palette-switcher";
import { Button } from "@/components/ui/button";

const sectionLabel: Record<SectionId, string> = {
  hero: "Beranda",
  countdown: "Countdown",
  opening: "Sambutan",
  schedule: "Jadwal",
  location: "Lokasi",
  dressCode: "Dress Code",
  ourStory: "Cerita",
  gallery: "Galeri",
  rsvp: "RSVP",
  guestbook: "Ucapan",
  digitalEnvelope: "Amplop",
  faq: "FAQ",
};

export function TopNav({
  invitation,
  sections,
}: {
  invitation: InvitationConfig;
  sections: SectionsConfig;
}) {
  const enabled = useMemo(
    () => sections.order.filter((id) => sections.enabled[id]),
    [sections],
  );

  const maxItems = invitation.navigation?.maxItems ?? 6;

  const navItems = useMemo(() => {
    const labels = invitation.navigation?.labels ?? ({} as Partial<Record<SectionId, string>>);
    return enabled
      .filter((id) => id !== "hero")
      .slice(0, maxItems)
      .map((id) => ({ id, label: labels[id] ?? sectionLabel[id] }));
  }, [enabled, invitation.navigation?.labels, maxItems]);

  const [active, setActive] = useState<SectionId | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const ids = enabled.filter((id) => id !== "hero");
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;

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
      { rootMargin: "-30% 0px -60% 0px", threshold: [0.05, 0.1, 0.2] },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);

  useEffect(() => {
    const root = pillRef.current;
    if (!root || !active) return;
    const el = root.querySelector<HTMLElement>(`a[data-nav-id="${active}"]`);
    if (!el) return;

    const compute = () => {
      const rootRect = root.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      setIndicator({
        left: elRect.left - rootRect.left,
        width: elRect.width,
      });
    };

    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [active, navItems.length]);

  return (
    <nav className="sticky top-0 z-50 hidden w-full md:block">
      <div className="mx-auto flex h-20 max-w-[1120px] items-center justify-between px-6">
        <a
          href="#hero"
          className="font-[family-name:var(--font-heading)] text-xl italic tracking-tight"
        >
          {invitation.couple.cover.names}
        </a>

        <div className="flex items-center gap-3 lg:gap-4">
          <div
            ref={pillRef}
            className="relative rounded-full border bg-background/60 p-1 backdrop-blur"
          >
            {indicator && (
              <div
                aria-hidden
                className="absolute bottom-1 top-1 rounded-full bg-foreground/6 shadow-sm transition-[left,width] duration-300 ease-out"
                style={{ left: indicator.left, width: indicator.width }}
              />
            )}
            {navItems.map((it) => (
              <a
                key={it.id}
                href={`#${it.id}`}
                data-nav-id={it.id}
                className={[
                  "inline-flex items-center justify-center rounded-full px-4 py-2 font-[family-name:var(--font-heading)] text-sm italic transition-colors",
                  active === it.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {it.label}
              </a>
            ))}
          </div>

          <ThemePaletteSwitcherDesktop />

          <Button asChild className="rounded-full px-6">
            <a href="#rsvp">RSVP</a>
          </Button>
        </div>
      </div>
    </nav>
  );
}

