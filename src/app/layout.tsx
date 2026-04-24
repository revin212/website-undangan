import type { Metadata } from "next";
import { Geist_Mono, Inter, Noto_Serif } from "next/font/google";
import "./globals.css";
import { ThemePaletteProvider } from "@/components/providers/theme-palette-provider";
import { ThemePaletteSwitcherMobileFab } from "@/components/theme-palette-switcher";
import { Toaster } from "@/components/ui/sonner";
import { loadInvitationConfig } from "@/lib/config";
import { presetIdToClassName } from "@/lib/theme-presets";
import { cn } from "@/lib/utils";

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const bodySans = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const headingSerif = Noto_Serif({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Undangan Pernikahan",
  description: "Template undangan pernikahan modern.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const invitation = await loadInvitationConfig();
  const themeClass = presetIdToClassName(invitation.theme.preset);
  const paletteSwitcherEnabled =
    invitation.theme.paletteSwitcher?.enabled !== false;

  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={cn(
        bodySans.variable,
        headingSerif.variable,
        geistMono.variable,
        "h-full antialiased",
        themeClass,
      )}
    >
      <body className="flex min-h-full flex-col">
        <ThemePaletteProvider
          defaultPreset={invitation.theme.preset}
          switcherEnabled={paletteSwitcherEnabled}
          slug={invitation.meta.slug}
        >
          {children}
          <ThemePaletteSwitcherMobileFab />
        </ThemePaletteProvider>
        <Toaster richColors />
      </body>
    </html>
  );
}
