import Image from "next/image";

import type { InvitationConfig } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { SectionShell } from "@/components/sections/section-shell";

export function HeroSection({ invitation }: { invitation: InvitationConfig }) {
  const cover = invitation.couple.cover;

  return (
    <header id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={cover.backgroundImage}
          alt=""
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
        <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-48 bottom-24 h-[520px] w-[520px] rounded-full bg-accent/25 blur-3xl" />
      </div>

      <SectionShell className="relative" tone="plain">
        <div className="mx-auto flex min-h-[92svh] w-full max-w-[1120px] flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="rounded-full border bg-background/60 px-4 py-2 font-sans text-xs font-semibold tracking-[0.25em] text-muted-foreground backdrop-blur">
              {cover.headline.toUpperCase()}
            </div>

            <h1 className="font-[family-name:var(--font-heading)] text-4xl leading-[1.03] tracking-[-0.03em] md:text-7xl">
              {cover.names}
            </h1>

            <p className="font-[family-name:var(--font-heading)] text-lg italic text-muted-foreground md:text-2xl">
              {cover.dateText}
            </p>

            <div className="mt-4 overflow-hidden rounded-t-[999px] rounded-b-3xl border border-border/60 bg-card/70 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.35)] backdrop-blur">
              <div className="relative h-[360px] w-[280px] md:h-[420px] md:w-[320px]">
                <Image
                  src={cover.portraitImage}
                  alt={cover.names}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-6">
              <Button
                asChild
                size="lg"
                className="rounded-full px-10 font-sans text-xs font-semibold tracking-[0.2em] shadow-sm"
              >
                <a href={cover.ctaHref ?? "#content"}>{cover.ctaText}</a>
              </Button>
            </div>
          </div>
        </div>
      </SectionShell>
    </header>
  );
}

