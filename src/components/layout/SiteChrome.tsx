"use client";

import { usePathname } from "next/navigation";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlobalCanvas } from "@/components/layout/GlobalCanvas";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <main className="flex-1 flex flex-col min-h-screen bg-obsidian">{children}</main>;
  }

  return (
    <>
      <GlobalCanvas />
      <LenisProvider>
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </LenisProvider>
    </>
  );
}
