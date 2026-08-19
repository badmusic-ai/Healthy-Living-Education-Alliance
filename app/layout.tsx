import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Healthy Living Education Alliance | HLE Alliance",
  description: "Empowering communities through health education, prevention initiatives, and accessible wellness resources.",
  metadataBase: new URL("https://HLEAlliance.org"),
  openGraph: { title: "Healthy Living Education Alliance", description: "Health knowledge should belong to everyone.", url: "https://HLEAlliance.org", siteName: "HLE Alliance", type: "website" },
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
