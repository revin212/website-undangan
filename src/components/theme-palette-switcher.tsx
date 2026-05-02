"use client";

import * as React from "react";
import { CheckIcon, PaletteIcon } from "lucide-react";

import { useThemePalette } from "@/components/providers/theme-palette-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { THEME_PRESETS } from "@/lib/theme-presets";
import { cn } from "@/lib/utils";

function PalettePickerDialogBody({ onSelect }: { onSelect: () => void }) {
  const { preset, setPreset } = useThemePalette();

  return (
    <>
      <DialogHeader>
        <DialogTitle className="font-[family-name:var(--font-heading)]">
          Palet warna
        </DialogTitle>
        <DialogDescription>
          Pilih nuansa warna undangan. Preferensi tersimpan di perangkat Anda.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        {THEME_PRESETS.map((p) => {
          const active = preset === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPreset(p.id);
                onSelect();
              }}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors",
                active
                  ? "border-primary bg-primary/5 ring-1 ring-primary/25"
                  : "border-border/80 hover:bg-muted/60",
              )}
            >
              <span
                className="size-10 shrink-0 rounded-lg border border-border/60 shadow-inner"
                style={{ background: p.swatch }}
                aria-hidden
              />
              <span className="min-w-0 flex-1">
                <span className="block font-[family-name:var(--font-heading)] text-sm font-medium italic">
                  {p.label}
                </span>
              </span>
              {active ? (
                <CheckIcon className="size-4 shrink-0 text-primary" />
              ) : null}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function ThemePaletteSwitcherDesktop({
  className,
}: {
  className?: string;
}) {
  const { switcherEnabled } = useThemePalette();
  const [open, setOpen] = React.useState(false);

  if (!switcherEnabled) return null;

  return (
    <div className={cn("shrink-0", className)}>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full border-border/80 bg-background/85 supports-[backdrop-filter]:bg-background/70 px-3"
              aria-label="Pilih palet warna"
            >
              <PaletteIcon className="size-4" />
              <span className="hidden font-sans text-xs font-medium lg:inline">
                Palet
              </span>
            </Button>
          }
        />
        <DialogContent className="max-w-sm gap-3">
          <PalettePickerDialogBody onSelect={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function ThemePaletteSwitcherMobileFab() {
  const { switcherEnabled } = useThemePalette();
  const [open, setOpen] = React.useState(false);

  if (!switcherEnabled) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[52] md:hidden">
      <div className="pointer-events-none mx-auto flex max-w-[1120px] justify-end px-4 pt-4">
        {/* Hanya area tombol yang menerima klik; full-width flex tidak boleh pointer-events-auto (memblokir header/burger di bawah). */}
        <div className="pointer-events-auto">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="rounded-full border-border/80 bg-background/90 shadow-sm supports-[backdrop-filter]:bg-background/80"
                  aria-label="Pilih palet warna"
                >
                  <PaletteIcon className="size-4" />
                </Button>
              }
            />
            <DialogContent className="max-w-sm gap-3">
              <PalettePickerDialogBody onSelect={() => setOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
