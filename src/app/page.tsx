import { loadInvitationConfig, loadSectionsConfig } from "@/lib/config";
import { SectionRenderer } from "@/components/section-renderer";
import { TopNav } from "@/components/top-nav";
import { MobileNav } from "@/components/mobile-nav";

export const revalidate = 3600;

export default async function Home() {
  const [invitation, sections] = await Promise.all([
    loadInvitationConfig(),
    loadSectionsConfig(),
  ]);

  return (
    <main className="flex-1 pt-14 pb-8 md:pt-0 md:pb-0">
      <TopNav invitation={invitation} sections={sections} />
      <MobileNav invitation={invitation} sections={sections} />
      <div id="content" />
      <SectionRenderer invitation={invitation} sections={sections} />
      <footer className="border-t bg-background">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-4 px-6 py-14 text-center">
          <div className="font-[family-name:var(--font-heading)] text-xl italic">
            {invitation.couple.cover.names}
          </div>
          <div className="font-sans text-xs font-semibold tracking-[0.2em] text-muted-foreground">
            TERIMA KASIH ATAS DOA & RESTUNYA
          </div>
        </div>
      </footer>
    </main>
  );
}
