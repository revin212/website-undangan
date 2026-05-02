import dynamic from "next/dynamic";

import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";

const DigitalEnvelopeBody = dynamic(
  () =>
    import("@/components/sections/digital-envelope-body").then((m) => ({
      default: m.DigitalEnvelopeBody,
    })),
  {
    loading: () => (
      <div className="mx-auto mt-10 h-48 max-w-[960px] animate-pulse rounded-xl bg-muted/30 md:max-w-[920px]" />
    ),
  },
);

export function DigitalEnvelopeSection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  const env = invitation.digitalEnvelope;

  return (
    <SectionShell id="digitalEnvelope">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-3xl text-center md:max-w-2xl">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            {env.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            {env.description}
          </p>
        </div>

        <DigitalEnvelopeBody invitation={invitation} />
      </div>
    </SectionShell>
  );
}
