import dynamic from "next/dynamic";

import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";
import { Card } from "@/components/ui/card";

const GuestbookForm = dynamic(
  () =>
    import("@/components/sections/guestbook-form").then((m) => ({
      default: m.GuestbookForm,
    })),
  {
    loading: () => (
      <div className="mt-8 h-56 animate-pulse rounded-lg bg-muted/30" />
    ),
  },
);

export function GuestbookSection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  const cfg = invitation.guestbook;

  return (
    <SectionShell id="guestbook" tone="muted">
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

          <GuestbookForm invitation={invitation} />
        </Card>
      </div>
    </SectionShell>
  );
}
