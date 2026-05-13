import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DataInsight — Consulting Informatique & Transformation Numérique",
  description:
    "DataInsight accompagne votre transformation numérique : consulting IT, développement web & mobile, analyse de données et intelligence artificielle.",
  keywords: [
    "DataInsight",
    "consulting informatique",
    "développement web",
    "développement mobile",
    "data analysis",
    "intelligence artificielle",
    "transformation numérique",
    "IT consulting",
    "web development",
    "mobile development",
    "artificial intelligence",
  ],
  authors: [{ name: "DataInsight" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "DataInsight — Consulting & Transformation Numérique",
    description:
      "Votre partenaire pour la transformation numérique. Consulting IT, développement, data et IA.",
    siteName: "DataInsight",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
