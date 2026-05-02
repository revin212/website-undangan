import { cn } from "@/lib/utils";

export function SectionShell({
  id,
  tone = "plain",
  className,
  children,
}: {
  id?: string;
  tone?: "plain" | "muted";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 px-6 py-16 md:scroll-mt-24 md:py-20",
        tone === "muted"
          ? "bg-background/50 supports-[backdrop-filter]:bg-background/40"
          : "bg-transparent",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1120px]">{children}</div>
    </section>
  );
}

