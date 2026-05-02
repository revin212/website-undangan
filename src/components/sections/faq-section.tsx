import type { InvitationConfig } from "@/lib/schemas";
import { SectionShell } from "@/components/sections/section-shell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

export function FaqSection({ invitation }: { invitation: InvitationConfig }) {
  return (
    <SectionShell id="faq" tone="muted">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl">
            FAQ
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Pertanyaan yang sering ditanyakan.
          </p>
        </div>

        <Card className="mx-auto mt-10 max-w-3xl bg-card/85 px-5 py-4 shadow-[0_18px_60px_-36px_rgba(0,0,0,0.35)] supports-[backdrop-filter]:bg-card/70 md:px-8 md:py-6">
          <Accordion type="multiple" className="w-full">
            {invitation.faq.map((item, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="border-b border-border/60 last:border-b-0">
                <AccordionTrigger className="text-left py-5 text-base md:text-[15px]">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed md:text-[15px]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </div>
    </SectionShell>
  );
}

