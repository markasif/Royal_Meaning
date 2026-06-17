import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://royalmeaning.com"),
  title: {
    default: "Royal Meaning | Heritage Organic Linen & Apparel",
    template: "%s | Royal Meaning",
  },
  description: "Experience the uncompromising luxury of heritage organic linen. Crafted with custom hand-embroidered gold crown insignia, designed for longevity, and rooted in family legacy - where son meets dad.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Royal Meaning | Heritage Organic Linen & Apparel",
    description: "Experience the uncompromising luxury of heritage organic linen. Rooted in family legacy, where son meets dad.",
    url: "https://royalmeaning.com",
    siteName: "Royal Meaning",
    images: [
      {
        url: "/logo/logo-transparent.webp",
        width: 631,
        height: 471,
        alt: "Royal Meaning Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal Meaning | Heritage Organic Linen & Apparel",
    description: "Experience the uncompromising luxury of heritage organic linen. Rooted in family legacy, where son meets dad.",
    images: ["/logo/logo-transparent.webp"],
  },
  icons: {
    icon: [
      { url: "/logo/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/logo/favicon.ico",
    apple: "/logo/apple-touch-icon.png",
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
      className={`${bodoniModa.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
