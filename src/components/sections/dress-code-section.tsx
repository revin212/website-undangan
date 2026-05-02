import type { InvitationConfig } from "@/lib/schemas";
import { Card } from "@/components/ui/card";
import { SectionShell } from "@/components/sections/section-shell";

export function DressCodeSection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  const dc = invitation.dressCode;
  return (
    <SectionShell id="dressCode">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            {dc.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            {dc.description}
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {(dc.palette ?? []).map((c) => (
            <Card key={c.label} className="bg-card/85 px-5 py-5 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] supports-[backdrop-filter]:bg-card/70">
              <div className="flex items-center gap-4">
                <div
                  className="h-12 w-12 rounded-xl border"
                  style={{ background: c.hex }}
                  aria-hidden
                />
                <div className="text-left">
                  <div className="font-sans text-sm font-semibold">
                    {c.label}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    {c.hex}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

