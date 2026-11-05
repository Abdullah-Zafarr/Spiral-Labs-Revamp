import type { Metadata } from "next";
import { Inter_Tight, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

import { AccentProvider } from "@/components/AccentContext";
import { ScrollAnimations } from "@/components/ScrollAnimations";

export const metadata: Metadata = {
  title: "Spiral Lab | Senior AI Engineering Studio",
  description:
    "Spiral Lab is a senior AI engineering studio. Production AI systems, shipped and kept live.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#050B09] text-[#FDFDF8] antialiased">
        <AccentProvider>
          <ScrollAnimations />
          {children}
        </AccentProvider>
      </body>
    </html>
  );
}
