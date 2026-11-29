
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIGIVA — Digital Solution Studio | Jasa Pembuatan Website Profesional",
  description:
    "DIGIVA — Digital Solution Studio. Solusi digital dan jasa pembuatan website profesional untuk mengembangkan bisnis Anda.",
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
      <body>{children}</body>
    </html>
  );
}
