import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Consolas", "Courier New", "monospace"],
});

export const metadata: Metadata = {
  title: "HACKASTRA — HackAstra: VibeCoding Hackathon",
  description:
    "HACKASTRA is a student hackathon for young creators to explore technology, experiment with ideas and turn imagination into something real. Open to Classes 6–12, ages 12–18, solo or in teams of 2–4.",
  applicationName: "HACKASTRA",
  keywords: [
    "HACKASTRA",
    "HackAstra",
    "VibeCoding Hackathon",
    "student hackathon",
    "high school hackathon",
    "coding bootcamp",
  ],
  openGraph: {
    title: "HACKASTRA — HackAstra: VibeCoding Hackathon",
    description:
      "We don't just imagine. We build. A student technology festival for young creators in Classes 6–12.",
    siteName: "HACKASTRA",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "HACKASTRA — HackAstra: VibeCoding Hackathon",
    description:
      "We don't just imagine. We build. A student technology festival for young creators in Classes 6–12.",
  },
  icons: {
    icon: "/brand/hackastra-h-monogram.png",
    apple: "/brand/hackastra-h-monogram.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#ffffff] font-sans text-[#0a0a0b]">
        <div className="pointer-events-none fixed inset-x-0 bottom-0 top-[152px] z-30 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 60 }).map((_, i) => (
            <span
              key={i}
              className="absolute top-0 text-[#9ca3af]"
              style={{
                left: `${(i * 17 + 11) % 100}%`,
                animation: `ha-snowfall ${7 + (i % 6) * 2}s linear infinite`,
                animationDelay: `${(i % 8) * -1.1}s`,
                fontSize: `${14 + (i % 5) * 4}px`,
                opacity: 0.7,
                lineHeight: 1,
              }}
            >
              ❄
            </span>
          ))}
        </div>
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}
