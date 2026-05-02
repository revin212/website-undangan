import type { InvitationConfig } from "@/lib/schemas";
import { Card } from "@/components/ui/card";
import { SectionShell } from "@/components/sections/section-shell";

export function OurStorySection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  return (
    <SectionShell id="ourStory" tone="muted">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            Our Story
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Sepenggal cerita perjalanan kami.
          </p>
        </div>

        <div className="relative mx-auto mt-10 max-w-3xl">
          <div className="absolute inset-y-0 left-5 w-px bg-gradient-to-b from-transparent via-border to-transparent md:left-1/2 md:-ml-px" />

          <div className="space-y-6">
            {invitation.ourStory.map((item, idx) => (
              <StoryItem key={`${item.year}-${idx}`} item={item} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function StoryItem({
  item,
  idx,
}: {
  item: { year: string; title: string; description: string };
  idx: number;
}) {
  const isRight = idx % 2 === 1;
  return (
    <div className="relative md:grid md:grid-cols-2 md:gap-10">
      <div
        className={[
          "mb-3 flex items-center gap-3 md:mb-0",
          isRight ? "md:col-start-2 md:justify-start" : "md:justify-end",
        ].join(" ")}
      >
        <div className="relative z-10 grid h-10 w-10 place-items-center rounded-full border bg-background/85 shadow-sm supports-[backdrop-filter]:bg-background/70 md:absolute md:left-1/2 md:-ml-5">
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-[10px]" />
          <div className="relative h-2.5 w-2.5 rounded-full bg-primary" />
        </div>

        <Card
          className={[
            "w-full bg-card/85 px-5 py-5 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] supports-[backdrop-filter]:bg-card/70 md:w-[420px]",
            isRight ? "" : "md:ml-auto",
          ].join(" ")}
        >
          <div className="font-sans text-xs font-semibold tracking-[0.2em] text-primary">
            {item.year}
          </div>
          <div className="mt-2 font-[family-name:var(--font-heading)] text-xl">
            {item.title}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        </Card>
      </div>

      <div className={isRight ? "md:col-start-1" : "md:col-start-2"} />
    </div>
  );
}

