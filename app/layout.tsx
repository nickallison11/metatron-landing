import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";

// Same type as the Kevin app (2026-12-18): Instrument Serif headlines,
// Geist text, Geist Mono labels.
const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "metatron — Great founders exist everywhere. Now capital can find them.",
  description:
    "Credibility, both ways. Founders show who they are and what they've built. Investors find credible founders matched to their thesis.",
  icons: {
    icon: "/favicon-icon.png",
    shortcut: "/favicon-icon.png",
    apple: "/favicon-icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sans.variable} ${mono.variable} ${serif.variable} font-sans`}
      >
        <ThemeProvider>
          <div className="orb" aria-hidden />
          <div className="relative z-10 min-h-screen">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
