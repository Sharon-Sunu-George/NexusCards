import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexuscards.vercel.app"),
  title: {
    default: "NexusCards — Precision NFC Business Cards & Smart Tags",
    template: "%s",
  },
  description:
    "Discover premium NFC business cards and smart tags by NexusCards. Share your digital profile instantly with a single tap.",
  keywords: [
    "NFC business cards",
    "digital business cards",
    "NFC tags",
    "smart networking",
    "metal NFC card",
    "NexusCards",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "NexusCards",
    title: "NexusCards — Precision NFC Business Cards & Smart Tags",
    description:
      "Discover premium NFC business cards and smart tags by NexusCards. Share your digital profile instantly with a single tap.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexusCards — Precision NFC Business Cards & Smart Tags",
    description:
      "Discover premium NFC business cards and smart tags by NexusCards. Share your digital profile instantly with a single tap.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "scroll-smooth",
        inter.variable,
        manrope.variable,
        "font-sans"
      )}
    >
      <body className="min-h-screen bg-nexus-bg text-nexus-charcoal antialiased selection:bg-nexus-navy selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
