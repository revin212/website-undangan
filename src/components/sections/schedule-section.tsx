import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ScheduleSection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  return (
    <SectionShell id="schedule" tone="muted">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-6 text-center">
        <div className="max-w-3xl">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            Jadwal Acara
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Dengan memohon rahmat dan ridho Allah SWT, kami mengundang
            Bapak/Ibu/Saudara/i untuk hadir pada acara pernikahan kami.
          </p>
        </div>

        <div className="mt-2 grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {invitation.schedules.map((s) => (
            <ScheduleCard
              key={s.id}
              title={s.title}
              dateText={s.dateText}
              timeText={s.timeText}
              venue={`${s.venueName}\n${s.venueCity}`}
              accent={s.accent}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function ScheduleCard({
  title,
  dateText,
  timeText,
  venue,
  accent,
}: {
  title: string;
  dateText: string;
  timeText: string;
  venue: string;
  accent: "primary" | "accent" | "secondary";
}) {
  const topBarClass =
    accent === "primary"
      ? "bg-primary"
      : accent === "secondary"
        ? "bg-secondary"
        : "bg-accent";

  return (
    <Card className="relative overflow-hidden bg-card/85 px-6 py-8 text-center shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] supports-[backdrop-filter]:bg-card/70">
      <div className={cn("absolute inset-x-0 top-0 h-1", topBarClass)} />
      <h3 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl">
        {title}
      </h3>
      <div className="mt-4 space-y-1 text-sm text-muted-foreground md:text-base">
        <div className="font-semibold text-foreground/90">{dateText}</div>
        <div>{timeText}</div>
      </div>
      <div className="mx-auto my-5 h-px w-12 bg-border" />
      <div className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground md:text-base">
        {venue}
      </div>
    </Card>
  );
}

