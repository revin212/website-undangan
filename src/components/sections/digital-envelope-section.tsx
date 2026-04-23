"use client";

import Image from "next/image";
import { toast } from "sonner";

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DigitalEnvelopeSection({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  const env = invitation.digitalEnvelope;
  const bank = env.methods.filter((m) => m.type === "bank");
  const ewallet = env.methods.filter((m) => m.type === "ewallet");
  const qris = env.methods.filter((m) => m.type === "qris");

  return (
    <SectionShell id="digitalEnvelope">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            {env.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            {env.description}
          </p>
        </div>

        <Card className="mx-auto mt-10 max-w-3xl bg-card/70 px-5 py-6 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] backdrop-blur md:px-8 md:py-8">
          <Tabs defaultValue={bank.length ? "bank" : qris.length ? "qris" : "ewallet"}>
            <TabsList className="grid w-full grid-cols-3 rounded-full border bg-background/40 p-1 backdrop-blur">
              <TabsTrigger value="bank" disabled={!bank.length} className="rounded-full text-xs">
                Bank
              </TabsTrigger>
              <TabsTrigger value="qris" disabled={!qris.length} className="rounded-full text-xs">
                QRIS
              </TabsTrigger>
              <TabsTrigger value="ewallet" disabled={!ewallet.length} className="rounded-full text-xs">
                E-Wallet
              </TabsTrigger>
            </TabsList>

            <TabsContent value="bank" className="mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                {bank.map((m, idx) => (
                  <MethodCard
                    key={idx}
                    title={m.bankName}
                    subtitle={m.accountName}
                    value={m.accountNumber}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="ewallet" className="mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                {ewallet.map((m, idx) => (
                  <MethodCard
                    key={idx}
                    title={m.provider}
                    subtitle={m.accountName}
                    value={m.account}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="qris" className="mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                {qris.map((m, idx) => (
                  <QrisCard key={idx} label={m.label} image={m.image} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </SectionShell>
  );
}

function MethodCard({
  title,
  subtitle,
  value,
}: {
  title: string;
  subtitle: string;
  value: string;
}) {
  return (
    <Card className="bg-background/40 px-5 py-5 shadow-sm backdrop-blur">
      <div className="font-sans text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        {title.toUpperCase()}
      </div>
      <div className="mt-2 text-base font-semibold">{subtitle}</div>
      <div className="mt-2 font-mono text-sm text-muted-foreground">{value}</div>
      <div className="mt-5 flex gap-2">
        <Button
          variant="secondary"
          className="rounded-full"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              toast.success("Berhasil disalin");
            } catch {
              toast.error("Gagal menyalin");
            }
          }}
        >
          Copy
        </Button>
      </div>
    </Card>
  );
}

function QrisCard({ label, image }: { label: string; image: string }) {
  return (
    <Card className="bg-background/40 px-5 py-5 shadow-sm backdrop-blur">
      <div className="font-sans text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        {label.toUpperCase()}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <QrisDialog label={label} image={image} />
        <Button asChild variant="outline" className="rounded-full">
          <a href={image} download>
            Unduh QR
          </a>
        </Button>
      </div>
    </Card>
  );
}

function QrisDialog({ label, image }: { label: string; image: string }) {
  return (
    <Dialog>
      <Button variant="secondary" className="rounded-full" asChild>
        <button type="button">Lihat QR</button>
      </Button>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-heading)]">
            {label}
          </DialogTitle>
        </DialogHeader>
        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-xl border bg-muted/20">
          <Image src={image} alt={label} fill className="object-contain" />
        </div>
      </DialogContent>
    </Dialog>
  );
}

