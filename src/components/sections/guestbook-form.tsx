"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import type { InvitationConfig } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function GuestbookForm({ invitation }: { invitation: InvitationConfig }) {
  const cfg = invitation.guestbook;
  const schema = useMemo(() => {
    return z.object({
      name: z.string().min(2, "Nama minimal 2 karakter"),
      message: z.string().min(2, "Ucapan minimal 2 karakter").max(1000),
      phone: cfg.fields.phone
        ? z.string().min(8, "Nomor terlalu pendek")
        : z.string().optional(),
    });
  }, [cfg.fields.phone]);

  type FormValues = z.infer<typeof schema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", message: "", phone: "" },
  });

  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(values: FormValues) {
    try {
      setSubmitting(true);
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const msg = await safeReadError(res);
        throw new Error(msg);
      }
      toast.success("Ucapan terkirim. Terima kasih!");
      form.reset({ name: "", message: "", phone: "" });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal mengirim ucapan");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="mt-8 grid gap-5"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="grid gap-2">
        <Label htmlFor="gb-name">Nama</Label>
        <Input id="gb-name" {...form.register("name")} placeholder="Nama Anda" />
        {form.formState.errors.name && (
          <div className="text-xs text-destructive">
            {form.formState.errors.name.message}
          </div>
        )}
      </div>

      {cfg.fields.phone && (
        <div className="grid gap-2">
          <Label htmlFor="gb-phone">No. HP (opsional)</Label>
          <Input id="gb-phone" {...form.register("phone")} placeholder="08xxxxxxxxxx" />
        </div>
      )}

      <div className="grid gap-2">
        <Label htmlFor="gb-message">Ucapan & Doa</Label>
        <Textarea
          id="gb-message"
          {...form.register("message")}
          placeholder="Tuliskan ucapan dan doa terbaik..."
          rows={5}
        />
        {form.formState.errors.message && (
          <div className="text-xs text-destructive">
            {form.formState.errors.message.message}
          </div>
        )}
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="mt-2 rounded-full"
        size="lg"
      >
        {submitting ? "Mengirim..." : "Kirim Ucapan"}
      </Button>
    </form>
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
