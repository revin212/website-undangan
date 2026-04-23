"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function GallerySection({ invitation }: { invitation: InvitationConfig }) {
  const items = invitation.gallery;
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  const selected = useMemo(() => items[startIndex], [items, startIndex]);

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

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {items.map((img, idx) => (
            <Card
              key={`${img.src}-${idx}`}
              className={[
                "group overflow-hidden bg-card/70 p-0 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] backdrop-blur",
                idx === 1 ? "md:col-span-2" : "",
                idx === 2 ? "md:col-span-2" : "",
              ].join(" ")}
            >
              <button
                type="button"
                className="relative block aspect-[4/3] w-full"
                onClick={() => {
                  setStartIndex(idx);
                  setOpen(true);
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="inline-flex rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                    {img.alt}
                  </div>
                </div>
              </button>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            variant="outline"
            className="rounded-full px-7"
            onClick={() => {
              setStartIndex(0);
              setOpen(true);
            }}
          >
            Lihat Slideshow
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl bg-card/75 backdrop-blur">
          <DialogHeader>
            <DialogTitle className="font-[family-name:var(--font-heading)]">
              {selected?.alt ?? "Galeri"}
            </DialogTitle>
          </DialogHeader>

          <Carousel opts={{ startIndex }}>
            <CarouselContent>
              {items.map((img, idx) => (
                <CarouselItem key={`${img.src}-${idx}`}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border bg-background/40">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-contain"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-4 flex items-center justify-between">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </Carousel>
        </DialogContent>
      </Dialog>
    </SectionShell>
  );
}

