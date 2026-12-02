import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Geist } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NexusCards — Precision NFC Cards & Contactless Hardware",
  description:
    "Precision-machined metal NFC cards, matte polymer editions, and smart tap hardware. Share your contact, portfolio, or studio links in one tap—no app required.",
  keywords: [
    "NFC business cards",
    "metal NFC card",
    "contactless business card",
    "smart tap stand",
    "NexusCards",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("scroll-smooth", plusJakarta.variable, jetbrainsMono.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-screen bg-nexus-bg text-nexus-charcoal antialiased selection:bg-nexus-navy selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
