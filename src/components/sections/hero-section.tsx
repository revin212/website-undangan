import Image from "next/image";

import type { InvitationConfig } from "@/lib/schemas";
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
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px]"
          style={{
            background:
              "radial-gradient(ellipse 420px 380px at 50% 50%, color-mix(in oklch, var(--primary) 20%, transparent) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-48 bottom-24 h-[560px] w-[560px]"
          style={{
            background:
              "radial-gradient(ellipse 440px 400px at 50% 50%, color-mix(in oklch, var(--accent) 25%, transparent) 0%, transparent 70%)",
          }}
        />
      </div>

      <SectionShell className="relative" tone="plain">
        <div className="mx-auto flex min-h-[92svh] w-full max-w-[1120px] flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="rounded-full border bg-background/85 px-4 py-2 font-sans text-xs font-semibold tracking-[0.25em] text-muted-foreground supports-[backdrop-filter]:bg-background/70">
              {cover.headline.toUpperCase()}
            </div>

            <h1 className="font-[family-name:var(--font-heading)] text-4xl leading-[1.03] tracking-[-0.03em] md:text-7xl">
              {cover.names}
            </h1>

            <p className="font-[family-name:var(--font-heading)] text-lg italic text-muted-foreground md:text-2xl">
              {cover.dateText}
            </p>

            <div className="mt-4 overflow-hidden rounded-t-[999px] rounded-b-3xl border border-border/60 bg-card/85 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.35)] supports-[backdrop-filter]:bg-card/70">
              <div className="relative h-[360px] w-[280px] md:h-[420px] md:w-[320px]">
                <Image
                  src={cover.portraitImage}
                  alt={cover.names}
                  fill
                  sizes="(max-width: 768px) 280px, 320px"
                  className="object-cover"
                  unoptimized={cover.portraitImage.toLowerCase().endsWith(".svg")}
                />
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </header>
  );
}

