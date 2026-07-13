import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Background } from "@/components/site/background";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Conflict Atlas — Geopolitics, Mapped",
    template: "%s · Conflict Atlas",
  },
  description:
    "An interactive atlas of historical and ongoing world conflict. Scrub a century of history across an interactive map, explore timelines, and learn geopolitics visually.",
  keywords: [
    "conflict atlas",
    "geopolitics",
    "world map",
    "history",
    "Model UN",
    "education",
  ],
  openGraph: {
    title: "Conflict Atlas — Geopolitics, Mapped",
    description:
      "Scrub a century of conflict across an interactive world map. Explore timelines, parties, and humanitarian impact.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="relative min-h-screen overflow-x-hidden antialiased">
        <ThemeProvider>
          <Background />
          <Nav />
          <main className="relative z-10">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
