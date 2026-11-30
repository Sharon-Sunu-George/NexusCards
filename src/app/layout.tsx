import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NexusCards — Make Every Connection Count",
  description: "Discover thoughtfully designed physical cards and smart NFC technology, built for modern connection.",
  keywords: ["NFC cards", "smart business cards", "contactless card", "premium metal cards", "NexusCards"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-nexus-bg text-nexus-charcoal antialiased selection:bg-nexus-navy selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
