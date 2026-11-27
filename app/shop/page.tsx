import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/ShopBrowser";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <section className="page">
          <div className="wrap">
            <p className="muted">Loading the collection…</p>
          </div>
        </section>
      }
    >
      <ShopBrowser />
    </Suspense>
  );
}
