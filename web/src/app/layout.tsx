import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/navigation/footer";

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
  metadataBase: new URL("https://agentic-84d5446d.vercel.app"),
  title: "NovaFlix • Unlimited films, boxes & originals",
  description:
    "NovaFlix is a cinematic streaming experience with real-time box office listings, curated collections, and adaptive streaming qualities for every device.",
  openGraph: {
    title: "NovaFlix",
    description:
      "Animated Netflix-grade streaming experience with live box office sync.",
    url: "https://agentic-84d5446d.vercel.app",
    siteName: "NovaFlix",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "NovaFlix cinematic interface",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaFlix",
    description:
      "Animated Netflix-grade streaming experience with live box office sync.",
    creator: "@novaflix",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen overflow-x-hidden bg-black text-zinc-100 antialiased`}
      >
        <Header />
        <main className="relative flex min-h-[calc(100vh-144px)] flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
