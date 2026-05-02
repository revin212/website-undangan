"use client";

import { useEffect, useMemo, useState } from "react";

import type { InvitationConfig } from "@/lib/schemas";
import { Card } from "@/components/ui/card";
import { SectionShell } from "@/components/sections/section-shell";

function getRemaining(target: Date) {
  const now = new Date();
  const ms = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { ms, days, hours, minutes, seconds };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function CountdownSection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  const target = useMemo(
    () => new Date(invitation.event.weddingDateTime),
    [invitation.event.weddingDateTime],
  );

  return (
    <SectionShell id="countdown" tone="muted">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-6 text-center">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
          Menuju Hari Bahagia
        </h2>

        <CountdownTicker target={target} />
      </div>
    </SectionShell>
  );
}

function CountdownTicker({ target }: { target: Date }) {
  const [remaining, setRemaining] = useState(() => getRemaining(target));

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const clearTimer = () => {
      if (intervalId !== undefined) {
        clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    const tick = () => {
      const next = getRemaining(target);
      setRemaining(next);
      if (next.ms === 0) clearTimer();
    };

    const startTimer = () => {
      clearTimer();
      tick();
      intervalId = setInterval(() => {
        if (document.visibilityState !== "visible") return;
        const next = getRemaining(target);
        setRemaining(next);
        if (next.ms === 0) clearTimer();
      }, 1000);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        clearTimer();
      } else {
        tick();
        const r = getRemaining(target);
        if (r.ms > 0) startTimer();
      }
    };

    tick();
    if (getRemaining(target).ms > 0 && document.visibilityState === "visible") {
      startTimer();
    }

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimer();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [target]);

  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-3 md:max-w-none md:grid-cols-4 md:gap-5">
      <CountdownStat label="Hari" value={String(remaining.days)} />
      <CountdownStat label="Jam" value={pad2(remaining.hours)} />
      <CountdownStat label="Menit" value={pad2(remaining.minutes)} />
      <CountdownStat label="Detik" value={pad2(remaining.seconds)} />
    </div>
  );
}

function CountdownStat({ label, value }: { label: string; value: string }) {
  return (
    <Card className="w-full px-3 py-4 text-center shadow-sm md:px-4">
      <div className="font-[family-name:var(--font-heading)] text-3xl leading-none tabular-nums text-primary md:text-4xl">
        {value}
      </div>
      <div className="mt-2 font-sans text-[11px] font-semibold tracking-[0.2em] text-muted-foreground">
        {label.toUpperCase()}
      </div>
    </Card>
  );
}
