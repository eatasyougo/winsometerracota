import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="page">
      <div className="wrap prose">
        <p className="eyebrow">The studio</p>
        <h1>Winsome, by Renuka.</h1>
        <p className="lede">
          Terracotta jewellery, handmade in Bengaluru. Necklace sets, jhumkas, and pieces painted
          for one person’s colours.
        </p>
        <p>
          For two years Winsome lived on Instagram: designs posted, orders taken by message, pieces
          packed by hand. This shop is the next room in that studio. You can choose a design, pay,
          and send an address without a DM thread.
        </p>
        <blockquote>Your love makes our little business bloom.</blockquote>
        <p>
          Each piece is shaped, painted, and sealed by hand. Brushwork will not match a factory
          pair, and that is the point. Keep the jewellery dry, store it flat, and it will travel
          with a saree for a long time.
        </p>
        <p>
          The studio ships across India. Dispatch is usually 3–5 working days. If a piece arrives
          damaged, write within 48 hours with a photograph and it will be replaced. A custom colour
          is made for you, so it is not refundable once painting has started.
        </p>
        <p>
          <Link href="/shop">Shop the collection</Link>
          {" · "}
          <a href="https://www.instagram.com/winsome_terracotta_jewelleries/" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </p>
      </div>
    </section>
  );
}
