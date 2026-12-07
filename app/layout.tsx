import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { site } from "@/content/site";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s — ${site.name}` },
  description: site.intro,
  openGraph: { title: `${site.name} — ${site.role}`, description: site.intro, type: "website" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f6f0e6" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Render per request so every page gets its own CSP nonce (see proxy.ts).
  await connection();
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
