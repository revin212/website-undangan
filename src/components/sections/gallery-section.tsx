"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { XIcon } from "lucide-react";

const GALLERY_MAX = 4;

export function GallerySection({ invitation }: { invitation: InvitationConfig }) {
  const items = useMemo(
    () => invitation.gallery.slice(0, GALLERY_MAX),
    [invitation.gallery],
  );
  const [open, setOpen] = useState(false);
  /** Slide aktif (judul, counter, dots) — di-sync dari carousel */
  const [activeSlide, setActiveSlide] = useState(0);
  /** Index awal saat carousel di-mount (hanya di-set dari klik thumbnail) */
  const [mountStartIndex, setMountStartIndex] = useState(0);
  /** Nomor sesi lightbox — naik tiap buka dari grid supaya carousel fresh */
  const [lightboxKey, setLightboxKey] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const selected = useMemo(() => items[activeSlide], [items, activeSlide]);

  useEffect(() => {
    if (!carouselApi) return;
    const onSelect = () => {
      setActiveSlide(carouselApi.selectedScrollSnap());
    };
    carouselApi.on("select", onSelect);
    return () => {
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi]);

  const openLightboxFromThumb = (idx: number) => {
    setMountStartIndex(idx);
    setActiveSlide(idx);
    setLightboxKey((k) => k + 1);
    setOpen(true);
  };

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

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
          {items.map((img, idx) => (
            <Card
              key={`${img.src}-${idx}`}
              className="group overflow-hidden rounded-xl border border-border/60 bg-card/70 p-0 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] backdrop-blur"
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
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-black/75 backdrop-blur-md data-open:animate-in data-open:fade-in-0"
          className={cn(
            "max-h-[min(92vh,900px)] w-[min(96vw,920px)] gap-0 overflow-hidden rounded-2xl border border-white/10",
            "bg-zinc-950/85 p-0 text-white shadow-[0_25px_80px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/10",
            "sm:max-w-[min(96vw,920px)]",
          )}
        >
          <DialogTitle className="sr-only">
            Galeri — {selected?.alt ?? "foto"}
          </DialogTitle>

          <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="min-w-0 flex-1">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.35em] text-white/45">
                Galeri
              </p>
              <p className="truncate font-[family-name:var(--font-heading)] text-base italic text-white sm:text-lg">
                {selected?.alt ?? "—"}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-sans text-xs tabular-nums text-white/80">
                {activeSlide + 1}
                <span className="mx-1 text-white/35">/</span>
                {items.length}
              </span>
              <DialogClose
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/12 hover:text-white"
                    aria-label="Tutup"
                  />
                }
              >
                <XIcon className="size-4" />
              </DialogClose>
            </div>
          </div>

          <div className="relative bg-black/40">
            <Carousel
              key={lightboxKey}
              setApi={setCarouselApi}
              opts={{
                align: "center",
                loop: items.length > 1,
                duration: 22,
                startIndex: mountStartIndex,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-0">
                {items.map((img, idx) => (
                  <CarouselItem key={`${img.src}-${idx}`} className="basis-full pl-0">
                    <div className="relative aspect-[4/5] w-full max-h-[min(62vh,720px)] sm:aspect-[16/10] sm:max-h-[min(58vh,680px)]">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        priority={idx === mountStartIndex}
                        sizes="(max-width: 768px) 96vw, 920px"
                        className="object-contain"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20"
                        aria-hidden
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              {items.length > 1 ? (
                <>
                  <CarouselPrevious
                    variant="outline"
                    className={cn(
                      "left-2 top-1/2 z-10 h-11 w-11 -translate-y-1/2 rounded-full border-white/20 bg-black/45 text-white shadow-lg backdrop-blur-md",
                      "hover:border-white/35 hover:bg-black/60 hover:text-white",
                      "disabled:pointer-events-none disabled:opacity-25",
                    )}
                  />
                  <CarouselNext
                    variant="outline"
                    className={cn(
                      "right-2 top-1/2 z-10 h-11 w-11 -translate-y-1/2 rounded-full border-white/20 bg-black/45 text-white shadow-lg backdrop-blur-md",
                      "hover:border-white/35 hover:bg-black/60 hover:text-white",
                      "disabled:pointer-events-none disabled:opacity-25",
                    )}
                  />
                </>
              ) : null}
            </Carousel>
          </div>

          {items.length > 1 ? (
            <div className="flex justify-center gap-2 border-t border-white/10 px-4 py-4">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === activeSlide
                      ? "w-8 bg-white"
                      : "w-2 bg-white/25 hover:bg-white/45",
                  )}
                  aria-label={`Lihat foto ${i + 1}`}
                  onClick={() => carouselApi?.scrollTo(i)}
                />
              ))}
            </div>
          ) : (
            <div className="h-3 border-t border-white/10" />
          )}
        </DialogContent>
      </Dialog>
    </SectionShell>
  );
}
