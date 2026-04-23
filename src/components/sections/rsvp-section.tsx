"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function RsvpSection({ invitation }: { invitation: InvitationConfig }) {
  const cfg = invitation.rsvp;
  const schema = useMemo(() => {
    return z.object({
      name: z.string().min(2, "Nama minimal 2 karakter"),
      attendance: z.enum(["yes", "no"]),
      guestCount: z.number().int().min(1).max(10).optional(),
      phone: cfg.fields.phone
        ? z.string().min(8, "Nomor terlalu pendek")
        : z.string().optional(),
      message: cfg.fields.message ? z.string().min(0).max(500) : z.string().optional(),
    });
  }, [cfg.fields.message, cfg.fields.phone]);

  type FormValues = z.infer<typeof schema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      attendance: "yes",
      guestCount: 1,
      phone: "",
      message: "",
    },
  });

  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(values: FormValues) {
    try {
      setSubmitting(true);
      const payload: Record<string, unknown> = { ...values };
      if (!cfg.fields.guestCount) delete payload.guestCount;
      if (!cfg.fields.phone) delete payload.phone;
      if (!cfg.fields.message) delete payload.message;

      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const msg = await safeReadError(res);
        throw new Error(msg);
      }
      toast.success("RSVP terkirim. Terima kasih!");
      form.reset({ ...form.getValues(), name: "", phone: "", message: "" });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal mengirim RSVP");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SectionShell id="rsvp">
      <div className="mx-auto max-w-[1120px]">
        <Card className="mx-auto max-w-xl bg-card/70 px-6 py-10 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] backdrop-blur md:px-10 md:py-12">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
              {cfg.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
              {cfg.description}
            </p>
          </div>

          <form
            className="mt-8 grid gap-5"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <div className="grid gap-2">
              <Label htmlFor="rsvp-name">Nama Lengkap</Label>
              <Input id="rsvp-name" {...form.register("name")} placeholder="Nama Anda" />
              {form.formState.errors.name && (
                <div className="text-xs text-destructive">
                  {form.formState.errors.name.message}
                </div>
              )}
            </div>

            <div className="grid gap-2">
              <Label>Kehadiran</Label>
              <div className="grid gap-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3">
                  <input
                    type="radio"
                    value="yes"
                    {...form.register("attendance")}
                  />
                  <span>Ya, saya akan hadir</span>
                </label>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3">
                  <input
                    type="radio"
                    value="no"
                    {...form.register("attendance")}
                  />
                  <span>Maaf, saya tidak bisa hadir</span>
                </label>
              </div>
            </div>

            {cfg.fields.guestCount && (
              <div className="grid gap-2">
                <Label>Jumlah Tamu</Label>
                <Select
                  onValueChange={(v) => form.setValue("guestCount", Number(v))}
                  defaultValue="1"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih jumlah" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 10 }).map((_, i) => (
                      <SelectItem key={i + 1} value={String(i + 1)}>
                        {i + 1} Orang
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {cfg.fields.phone && (
              <div className="grid gap-2">
                <Label htmlFor="rsvp-phone">No. HP (opsional)</Label>
                <Input id="rsvp-phone" {...form.register("phone")} placeholder="08xxxxxxxxxx" />
              </div>
            )}

            {cfg.fields.message && (
              <div className="grid gap-2">
                <Label htmlFor="rsvp-message">Pesan (opsional)</Label>
                <Textarea
                  id="rsvp-message"
                  {...form.register("message")}
                  placeholder="Tulis pesan singkat..."
                  rows={4}
                />
              </div>
            )}

            <Button
              type="submit"
              disabled={submitting}
              className="mt-2 rounded-full"
              size="lg"
            >
              {submitting ? "Mengirim..." : "Kirim RSVP"}
            </Button>
          </form>
        </Card>
      </div>
    </SectionShell>
  );
}

async function safeReadError(res: Response) {
  try {
    const json = (await res.json()) as { error?: string };
    return json.error || "Gagal mengirim data";
  } catch {
    return "Gagal mengirim data";
  }
}

