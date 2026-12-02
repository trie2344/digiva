
import type { Metadata } from "next";
import "./globals.css";
import { Inter, Space_Grotesk, Space_Mono } from "next/font/google";
import SiteShell from "@/components/SiteShell";
import { Suspense } from "react";
import Footer from "@/components/Footer";

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL("https://ahonkastudio.com"),

  title: {
    default: "AHONKA — Digital Solution Studio",
    template: "%s | AHONKA",
  },

  description:
    "AHONKA — Digital Solution Studio. Solusi digital dan jasa pembuatan website profesional untuk mengembangkan bisnis Anda.",

  verification: {
    google: "Nfixs8MeSYfXvQleKal86XPj2A7rpjEKP2yhqAxwFGM",
  },

  openGraph: {
    siteName: "AHONKA — Digital Solution Studio",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>

      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
      >
        <Suspense fallback={null}>
  <SiteShell
    footer={
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    }
  >
    {children}
  </SiteShell>
</Suspense>
      </body>
    </html>
  );
}
