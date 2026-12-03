
import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import SiteShell from "@/components/SiteShell";
import { Suspense } from "react";
import Footer from "@/components/Footer";

const inter = localFont({
  src: [
    { path: "../public/fonts/inter/Inter-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/inter/Inter-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/inter/Inter-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/inter/Inter-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: [
    { path: "../public/fonts/space-grotesk/SpaceGrotesk-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/space-grotesk/SpaceGrotesk-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/space-grotesk/SpaceGrotesk-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = localFont({
  src: [
    { path: "../public/fonts/space-mono/SpaceMono-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/space-mono/SpaceMono-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-space-mono",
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

  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  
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
    <html
  lang="id"
  className={`${inter.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>

      <body>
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
