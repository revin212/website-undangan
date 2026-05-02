"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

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

export type GalleryImageItem = { src: string; alt: string };

export default function GalleryLightbox({
  open,
  onOpenChange,
  items,
  mountStartIndex,
  lightboxKey,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: GalleryImageItem[];
  mountStartIndex: number;
  lightboxKey: number;
}) {
  const [activeSlide, setActiveSlide] = useState(mountStartIndex);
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
                      unoptimized={img.src.toLowerCase().endsWith(".svg")}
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
  );
}
