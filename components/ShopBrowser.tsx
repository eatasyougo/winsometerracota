"use client";

import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { catalog } from "@/lib/products";
import { publicPath } from "@/lib/publicPath";

export function ShopBrowser() {
  const params = useSearchParams();
  const category = params.get("category");
  const filter = category === "sets" || category === "earrings" ? category : "all";
  const pieces = catalog().filter((product) => filter === "all" || product.category === filter);

  return (
    <section className="page">
      <div className="wrap">
        <p className="eyebrow">Shop</p>
        <h1>The collection</h1>
        <p className="lede narrow-copy">
          Necklace sets and jhumkas painted by hand. Prices are sample catalogue rates for this
          presentation — Renuka can change them in one list before the shop opens.
        </p>
        <div className="filters">
          <a href={publicPath("/shop")} aria-current={filter === "all" ? "page" : undefined}>
            All
          </a>
          <a href={publicPath("/shop?category=sets")} aria-current={filter === "sets" ? "page" : undefined}>
            Necklace sets
          </a>
          <a href={publicPath("/shop?category=earrings")} aria-current={filter === "earrings" ? "page" : undefined}>
            Earrings
          </a>
        </div>
        {pieces.length === 0 ? (
          <p className="muted">The earrings in the public photographs are paired with the sets above.</p>
        ) : (
          <div className="product-grid">
            {pieces.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
