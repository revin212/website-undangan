import type { InvitationConfig } from "@/lib/schemas";
import { LocationMapEmbed } from "@/components/sections/location-map-embed";
import { SectionShell } from "@/components/sections/section-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function LocationSection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  const loc = invitation.location;
  return (
    <SectionShell id="location">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <div className="flex flex-col justify-center">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            {loc.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            {loc.address}
          </p>
          <div className="mt-6">
            <Button asChild className="rounded-full px-7">
              <a href={loc.mapsLinkUrl} target="_blank" rel="noreferrer">
                Buka di Google Maps
              </a>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden bg-card/85 p-0 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] supports-[backdrop-filter]:bg-card/70">
          <LocationMapEmbed src={loc.googleMapsEmbedUrl} title="Google Maps" />
        </Card>
      </div>
    </SectionShell>
  );
}

