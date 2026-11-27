import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { Plate } from "@/components/Plate";
import { ProductCard } from "@/components/ProductCard";
import { formatINR } from "@/lib/pricing";
import { CARE, catalog, getProduct } from "@/lib/products";
import { publicPath } from "@/lib/publicPath";

export function generateStaticParams() {
  return catalog().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product?.name ?? "Piece" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product || product.hidden) notFound();

  const related = catalog()
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .slice(0, 3);

  return (
    <article className="page">
      <div className="wrap product">
        <div className="product-media">
          {product.photo ? <img src={publicPath(product.photo)} alt={product.name} /> : <Plate name={product.plate} />}
          {!product.photo && (
            <p className="fine">
              A studio drawing of this design. The photograph replaces it before launch.
            </p>
          )}
        </div>
        <div className="stack">
          <p className="eyebrow">{product.category === "earrings" ? "Earrings" : "Necklace set"}</p>
          <h1>{product.name}</h1>
          <p className="price large">{formatINR(product.price)}</p>
          <p>{product.description}</p>
          <ul className="details">
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <AddToCart slug={product.slug} />
          <p className="fine">Sample price. Made to order, dispatch in 3–5 working days.</p>
          {product.instagram && (
            <a href={product.instagram} target="_blank" rel="noreferrer">
              See this piece on Instagram
            </a>
          )}
          <h2>Care</h2>
          <ul className="details">
            {CARE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      {related.length > 0 && (
        <div className="wrap related">
          <h2>More from the studio</h2>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
          <Link href="/shop">Back to the shop</Link>
        </div>
      )}
    </article>
  );
}
