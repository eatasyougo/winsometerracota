import type { Metadata } from "next";
import { StudioDesk } from "@/components/StudioDesk";

export const metadata: Metadata = { title: "Studio desk" };

export default function StudioPage() {
  return (
    <section className="page">
      <div className="wrap">
        <p className="eyebrow">Studio desk</p>
        <h1>Orders and notes</h1>
        <p className="lede narrow-copy">
          Paid orders and contact notes land here. This page is for Renuka, not for customers.
        </p>
        <StudioDesk />
      </div>
    </section>
  );
}
