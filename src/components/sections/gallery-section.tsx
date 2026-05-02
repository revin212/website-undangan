import dynamic from "next/dynamic";

import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";

const GalleryInteractive = dynamic(
  () =>
    import("@/components/sections/gallery-interactive").then((m) => ({
      default: m.GalleryInteractive,
    })),
  {
    loading: () => <GalleryGridSkeleton />,
  },
);

function GalleryGridSkeleton() {
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="aspect-[4/5] animate-pulse rounded-xl bg-muted/40"
        />
      ))}
    </div>
  );
}

export function GallerySection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  return (
    <SectionShell id="gallery">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            Galeri
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Beberapa potret perjalanan kami.
          </p>
        </div>

        <GalleryInteractive invitation={invitation} />
      </div>
    </SectionShell>
  );
}
