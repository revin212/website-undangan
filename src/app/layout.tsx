import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import "./globals.css";
import {
  DeferredThemePaletteMobileFab,
  DeferredToaster,
} from "@/components/deferred-app-chrome";
import { ThemePaletteProvider } from "@/components/providers/theme-palette-provider";
import { loadInvitationConfig } from "@/lib/config";
import { loadThemeCss } from "@/lib/theme-css-loaders";
import { presetIdToClassName } from "@/lib/theme-presets";
import { cn } from "@/lib/utils";

const bodySans = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const headingSerif = Noto_Serif({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Undangan Pernikahan",
  description: "Template undangan pernikahan modern.",
  icons: {
    icon: [{ url: "/images/icon-wedding.svg", type: "image/svg+xml" }],
    apple: [{ url: "/images/icon-wedding.svg", type: "image/svg+xml" }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const invitation = await loadInvitationConfig();
  const paletteSwitcherEnabled =
    invitation.theme.paletteSwitcher?.enabled !== false;
  if (paletteSwitcherEnabled) {
    await import("@/lib/theme-preload-all");
  } else {
    await loadThemeCss(invitation.theme.preset);
  }
  const themeClass = presetIdToClassName(invitation.theme.preset);

  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={cn(
        bodySans.variable,
        headingSerif.variable,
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
          <DeferredThemePaletteMobileFab />
        </ThemePaletteProvider>
        <DeferredToaster />
      </body>
    </html>
  );
}
