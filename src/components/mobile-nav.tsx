"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapPinIcon,
  GiftIcon,
  CalendarClockIcon,
  MessageCircleHeartIcon,
} from "lucide-react";

import type { InvitationConfig, SectionId, SectionsConfig } from "@/lib/schemas";
import { Button } from "@/components/ui/button";

type NavItem = {
  id: SectionId;
  label: string;
  icon: React.ReactNode;
};

export function MobileNav({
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

  const items: NavItem[] = useMemo(() => {
    const labels = (invitation.navigation?.labels ?? {}) as Record<
      string,
      string | undefined
    >;

    const candidates: Array<NavItem | null> = [
      enabled.includes("schedule")
        ? {
            id: "schedule",
            label: labels.schedule ?? "Jadwal",
            icon: <CalendarClockIcon className="h-4 w-4" />,
          }
        : null,
      enabled.includes("location")
        ? {
            id: "location",
            label: labels.location ?? "Lokasi",
            icon: <MapPinIcon className="h-4 w-4" />,
          }
        : null,
      enabled.includes("guestbook")
        ? {
            id: "guestbook",
            label: labels.guestbook ?? "Ucapan",
            icon: <MessageCircleHeartIcon className="h-4 w-4" />,
          }
        : null,
      enabled.includes("digitalEnvelope")
        ? {
            id: "digitalEnvelope",
            label: labels.digitalEnvelope ?? "Amplop",
            icon: <GiftIcon className="h-4 w-4" />,
          }
        : null,
    ];

    const compact = candidates.filter(Boolean) as NavItem[];
    if (enabled.includes("rsvp")) {
      compact.push({
        id: "rsvp",
        label: labels.rsvp ?? "RSVP",
        icon: <span className="font-sans text-[11px] font-semibold">RSVP</span>,
      });
    }
    return compact.slice(0, 5);
  }, [enabled, invitation.navigation?.labels]);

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

  if (!items.length) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-3 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-3">
        <div className="absolute inset-x-0 bottom-0 top-0 -z-10 border-t bg-background/70 backdrop-blur" />
        {items.map((it) => {
          const isActive = active === it.id;
          const isRsvp = it.id === "rsvp";
          return (
            <Button
              key={it.id}
              asChild
              variant={isRsvp ? "default" : "ghost"}
              className={[
                "h-11 flex-1 rounded-full px-3",
                isActive && !isRsvp ? "bg-foreground/5 text-foreground" : "",
                !isRsvp ? "border border-transparent" : "",
              ].join(" ")}
            >
              <a href={`#${it.id}`} className="flex items-center justify-center gap-2">
                {it.icon}
                <span className="text-xs font-medium">{it.label}</span>
              </a>
            </Button>
          );
        })}
      </div>
    </div>
  );
}

