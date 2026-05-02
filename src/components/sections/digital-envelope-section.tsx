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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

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
        <div className="mx-auto max-w-3xl text-center md:max-w-2xl">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            {env.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            {env.description}
          </p>
        </div>

        <Card className="mx-auto mt-10 bg-card/70 px-5 py-6 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] backdrop-blur md:max-w-[920px] md:px-10 md:py-10 lg:max-w-[960px]">
          <Tabs defaultValue={bank.length ? "bank" : qris.length ? "qris" : "ewallet"}>
            <div className="mx-auto flex w-full justify-center px-0">
              <TabsList
                className={cn(
                  "flex h-auto !min-h-10 w-full max-w-xl flex-row gap-1 rounded-full border border-border/60 bg-muted/45 p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] backdrop-blur",
                  "md:!min-h-[3.25rem] md:max-w-[34rem] md:gap-1.5 md:p-1.5 md:shadow-[inset_0_1px_3px_rgba(0,0,0,0.08)]",
                  "lg:max-w-[38rem]",
                )}
              >
                <TabsTrigger
                  value="bank"
                  disabled={!bank.length}
                  className={cn(
                    "flex-1 basis-0 rounded-full px-2 py-2 text-xs font-medium",
                    "md:min-h-0 md:px-5 md:py-2.5 md:text-sm md:font-semibold md:tracking-wide",
                  )}
                >
                  Bank
                </TabsTrigger>
                <TabsTrigger
                  value="qris"
                  disabled={!qris.length}
                  className={cn(
                    "flex-1 basis-0 rounded-full px-2 py-2 text-xs font-medium",
                    "md:min-h-0 md:px-5 md:py-2.5 md:text-sm md:font-semibold md:tracking-wide",
                  )}
                >
                  QRIS
                </TabsTrigger>
                <TabsTrigger
                  value="ewallet"
                  disabled={!ewallet.length}
                  className={cn(
                    "flex-1 basis-0 rounded-full px-2 py-2 text-xs font-medium",
                    "md:min-h-0 md:px-5 md:py-2.5 md:text-sm md:font-semibold md:tracking-wide",
                  )}
                >
                  E-Wallet
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="bank" className="mt-6 md:mt-8">
              <div
                className={cn(
                  "grid gap-4 md:gap-6",
                  bank.length > 1 ? "md:grid-cols-2" : "md:mx-auto md:max-w-md",
                )}
              >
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

            <TabsContent value="ewallet" className="mt-6 md:mt-8">
              <div
                className={cn(
                  "grid gap-4 md:gap-6",
                  ewallet.length > 1 ? "md:grid-cols-2" : "md:mx-auto md:max-w-md",
                )}
              >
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

            <TabsContent value="qris" className="mt-6 md:mt-8">
              <div
                className={cn(
                  "grid gap-4 md:gap-6",
                  qris.length > 1 ? "md:grid-cols-2" : "md:mx-auto md:max-w-md",
                )}
              >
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
    <Card className="bg-background/40 px-5 py-5 shadow-sm backdrop-blur md:flex md:min-h-[200px] md:flex-col md:px-6 md:py-6">
      <div className="font-sans text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        {title.toUpperCase()}
      </div>
      <div className="mt-2 text-base font-semibold md:text-lg">{subtitle}</div>
      <div className="mt-2 font-mono text-sm text-muted-foreground">{value}</div>
      <div className="mt-5 flex gap-2 md:mt-auto md:pt-6">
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
    <Card className="bg-background/40 px-5 py-5 shadow-sm backdrop-blur md:px-6 md:py-6">
      <div className="font-sans text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        {label.toUpperCase()}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 md:mt-6">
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
  const isSvg = image.toLowerCase().endsWith(".svg");

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="secondary" type="button" className="rounded-full">
            Lihat QR
          </Button>
        }
      />
      <DialogContent className="max-w-md border-border/60 bg-popover sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-heading)]">{label}</DialogTitle>
        </DialogHeader>
        <div className="relative mx-auto aspect-square w-full max-w-[280px] min-h-[200px] overflow-hidden rounded-xl border border-border/60 bg-muted/30">
          <Image
            src={image}
            alt={label}
            fill
            sizes="280px"
            className="object-contain p-3"
            unoptimized={isSvg}
            priority={false}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
