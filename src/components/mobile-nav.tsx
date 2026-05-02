"use client";

import { useEffect, useMemo, useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";

import type { InvitationConfig, SectionsConfig, SectionId } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

export function MobileNav({
  invitation,
  sections,
}: {
  invitation: InvitationConfig;
  sections: SectionsConfig;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const enabled = useMemo(
    () => sections.order.filter((id) => sections.enabled[id]),
    [sections],
  );

  const maxItems = invitation.navigation?.maxItems ?? 6;

  const navItems = useMemo(() => {
    const labels =
      invitation.navigation?.labels ?? ({} as Partial<Record<SectionId, string>>);
    return enabled
      .filter((id) => id !== "hero")
      .slice(0, maxItems)
      .map((id) => ({ id, label: labels[id] ?? sectionLabel[id] }));
  }, [enabled, invitation.navigation?.labels, maxItems]);

  const [active, setActive] = useState<SectionId | null>(null);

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
      { rootMargin: "-15% 0px -70% 0px", threshold: [0.05, 0.12, 0.2] },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sidebarOpen]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sidebarOpen]);

  const names = invitation.couple.cover.names;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center gap-2 border-b border-border/60 bg-background/85 px-3 pr-14 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 md:hidden">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full"
          aria-expanded={sidebarOpen}
          aria-controls="mobile-nav-sidebar"
          aria-label={sidebarOpen ? "Tutup menu" : "Buka menu"}
          onClick={() => setSidebarOpen((o) => !o)}
        >
          {sidebarOpen ? (
            <XIcon className="size-5" />
          ) : (
            <MenuIcon className="size-5" />
          )}
        </Button>

        <a
          href="#hero"
          className="min-w-0 flex-1 truncate text-center font-[family-name:var(--font-heading)] text-base italic tracking-tight"
          onClick={() => setSidebarOpen(false)}
        >
          {names}
        </a>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[55] bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 md:hidden",
          sidebarOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        aria-hidden={!sidebarOpen}
        onClick={() => setSidebarOpen(false)}
      />

      <aside
        id="mobile-nav-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-[60] flex w-[min(88vw,300px)] flex-col border-r border-border/60 bg-background shadow-2xl transition-transform duration-300 ease-out md:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-hidden={!sidebarOpen}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border/60 px-4 py-4">
          <div className="min-w-0">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              Menu
            </p>
            <p className="mt-1 font-[family-name:var(--font-heading)] text-lg italic leading-tight">
              {names}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="shrink-0 rounded-full"
            aria-label="Tutup menu"
            onClick={() => setSidebarOpen(false)}
          >
            <XIcon className="size-4" />
          </Button>
        </div>

        <nav
          className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain px-3 py-4"
          aria-label="Navigasi halaman"
        >
          {navItems.map((it) => {
            const isActive = active === it.id;
            return (
              <a
                key={it.id}
                href={`#${it.id}`}
                className={cn(
                  "rounded-xl px-3 py-3 font-[family-name:var(--font-heading)] text-base italic transition-colors",
                  isActive
                    ? "bg-foreground/8 text-foreground"
                    : "text-muted-foreground active:bg-muted",
                )}
                onClick={() => setSidebarOpen(false)}
              >
                {it.label}
              </a>
            );
          })}
        </nav>

        {enabled.includes("rsvp") ? (
          <div className="border-t border-border/60 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <Button asChild className="w-full rounded-full">
              <a
                href="#rsvp"
                onClick={() => setSidebarOpen(false)}
              >
                RSVP
              </a>
            </Button>
          </div>
        ) : null}
      </aside>
    </>
  );
}
