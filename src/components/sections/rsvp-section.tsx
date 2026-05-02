import dynamic from "next/dynamic";

import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";
import { Card } from "@/components/ui/card";

const RsvpForm = dynamic(
  () =>
    import("@/components/sections/rsvp-form").then((m) => ({
      default: m.RsvpForm,
    })),
  {
    loading: () => (
      <div className="mt-8 h-64 animate-pulse rounded-lg bg-muted/30" />
    ),
  },
);

export function RsvpSection({ invitation }: { invitation: InvitationConfig }) {
  const cfg = invitation.rsvp;

  return (
    <SectionShell id="rsvp">
      <div className="mx-auto max-w-[1120px]">
        <Card className="mx-auto max-w-xl bg-card/85 px-6 py-10 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] supports-[backdrop-filter]:bg-card/70 md:px-10 md:py-12">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
              {cfg.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
              {cfg.description}
            </p>
          </div>

          <RsvpForm invitation={invitation} />
        </Card>
      </div>
    </SectionShell>
  );
}
