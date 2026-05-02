"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useState } from "react";

import type { InvitationConfig } from "@/lib/schemas";
import { Card } from "@/components/ui/card";

const GalleryLightbox = dynamic(() => import("./gallery-lightbox"), {
  ssr: false,
});

const GALLERY_MAX = 4;

export function GalleryInteractive({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  const items = useMemo(
    () => invitation.gallery.slice(0, GALLERY_MAX),
    [invitation.gallery],
  );
  const [open, setOpen] = useState(false);
  const [mountStartIndex, setMountStartIndex] = useState(0);
  const [lightboxKey, setLightboxKey] = useState(0);
  const [lightboxMounted, setLightboxMounted] = useState(false);

  const openLightboxFromThumb = (idx: number) => {
    setMountStartIndex(idx);
    setLightboxKey((k) => k + 1);
    setLightboxMounted(true);
    setOpen(true);
  };

  return (
    <>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
        {items.map((img, idx) => (
          <Card
            key={`${img.src}-${idx}`}
            className="group overflow-hidden rounded-xl border border-border/60 bg-card/85 p-0 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] supports-[backdrop-filter]:bg-card/70"
          >
            <button
              type="button"
              className="relative block aspect-[4/5] w-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              onClick={() => openLightboxFromThumb(idx)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 540px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                unoptimized={img.src.toLowerCase().endsWith(".svg")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="inline-flex rounded-full border bg-background/85 px-3 py-1 text-xs font-medium text-foreground supports-[backdrop-filter]:bg-background/70">
                  {img.alt}
                </div>
              </div>
            </button>
          </Card>
        ))}
      </div>

      {lightboxMounted ? (
        <GalleryLightbox
          key={lightboxKey}
          open={open}
          onOpenChange={setOpen}
          items={items}
          mountStartIndex={mountStartIndex}
          lightboxKey={lightboxKey}
        />
      ) : null}
    </>
  );
}
