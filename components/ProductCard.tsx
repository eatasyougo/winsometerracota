import Link from "next/link";
import { formatINR } from "@/lib/pricing";
import { publicPath } from "@/lib/publicPath";
import type { Product } from "@/lib/types";
import { Plate } from "./Plate";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="card">
      <div className="card-media">
        {product.photo ? (
          <img src={publicPath(product.photo)} alt="" />
        ) : (
          <Plate name={product.plate} />
        )}
      </div>
      <p className="card-kicker">{product.category === "earrings" ? "Earrings" : "Necklace set"}</p>
      <h3>{product.name}</h3>
      <p className="card-blurb">{product.blurb}</p>
      <p className="price">{formatINR(product.price)}</p>
    </Link>
  );
}
