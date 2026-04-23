import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";
import { Card } from "@/components/ui/card";

export function OpeningSection({ invitation }: { invitation: InvitationConfig }) {
  const opening = invitation.openingMessage;
  return (
    <SectionShell id="opening">
      <div className="mx-auto max-w-3xl">
        <Card className="px-6 py-10 text-center shadow-sm md:px-10 md:py-12">
          <div className="mx-auto mb-6 h-10 w-10 rounded-full bg-primary/10" />
          <h2 className="font-[family-name:var(--font-heading)] text-2xl italic md:text-3xl">
            {opening.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            {opening.quote}
          </p>
          <div className="mt-4 font-sans text-xs font-semibold tracking-[0.2em] text-muted-foreground">
            {opening.quoteSource}
          </div>

          <div className="mx-auto my-8 h-px w-16 bg-border" />

          <p className="text-base leading-relaxed text-foreground/90 md:text-lg">
            {opening.message}
          </p>
        </Card>
      </div>
    </SectionShell>
  );
}

