import type { Metadata } from "next";
import { Geist_Mono, Inter, Noto_Serif } from "next/font/google";
import "./globals.css";
import { loadInvitationConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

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

function themeClassFromPreset(preset: string) {
  switch (preset) {
    case "midnightLilac":
      return "theme-midnightLilac";
    case "coastalBlue":
      return "theme-coastalBlue";
    case "modernSage":
    default:
      return "theme-modernSage";
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const invitation = await loadInvitationConfig();
  const themeClass = themeClassFromPreset(invitation.theme.preset);

  return (
    <html
      lang="id"
      className={cn(
        bodySans.variable,
        headingSerif.variable,
        geistMono.variable,
        "h-full antialiased",
        themeClass,
      )}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
