"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/preview")) {
    return <main id="content">{children}</main>;
  }

  return (
    <>
      <p className="announce">Handmade in Bengaluru · Ships across India · Free over ₹1,499</p>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}
