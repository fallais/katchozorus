import type { Metadata, Viewport } from "next";
import { LanguageBoot } from "@/composition/web/LanguageBoot";
import "./globals.css";

export const metadata: Metadata = {
  title: "Katchozorus",
  description: "A handheld-style prehistoric creature-collecting RPG.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0f0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The boot script sets lang and data-language before hydration, hence the warning opt-out.
    <html lang="en" suppressHydrationWarning>
      <head>
        <LanguageBoot />
      </head>
      <body>{children}</body>
    </html>
  );
}
