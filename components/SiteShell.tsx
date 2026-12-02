
"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";

import Header from "@/components/Header";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import RevealObserver from "@/components/RevealObserver";

export default function SiteShell({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname.startsWith("/studio");

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <Suspense fallback={null}>
        <Header />
      </Suspense>

      {children}

      <FloatingWhatsApp />

      {footer}

      <RevealObserver />
    </>
  );
}
