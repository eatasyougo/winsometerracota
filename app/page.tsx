import Link from "next/link";
import { Plate } from "@/components/Plate";
import { ProductCard } from "@/components/ProductCard";
import { catalog } from "@/lib/products";

export default function HomePage() {
  const pieces = catalog();

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Bengaluru · handmade terracotta</p>
            <h1>Jewellery with the warmth of clay.</h1>
            <p className="lede">
              Necklace sets and jhumkas, painted by hand in Renuka’s studio. Choose a piece, pay by
              UPI or card, and it is packed for an address in India.
            </p>
            <div className="hero-actions">
              <Link className="btn ink" href="/shop">
                Shop the collection
              </Link>
              <Link className="btn ghost" href="/custom">
                Request a custom set
              </Link>
            </div>
            <ul className="facts">
              <li>Made to order</li>
              <li>Ships across India</li>
              <li>Custom colours welcome</li>
            </ul>
          </div>
          <div className="hero-stage">
            <Plate name="lotus" />
            <p>Signature Lotus necklace</p>
          </div>
        </div>
      </section>

      <section className="page">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The collection</p>
              <h2>Sets and earrings from the studio</h2>
            </div>
            <Link href="/shop">View all</Link>
          </div>
          <div className="product-grid">
            {pieces.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bench">
        <div className="wrap bench-grid">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/products/black-leaf.jpg`}
            alt="Carved black leaf studs and a corded choker laid on red cloth"
          />
          <div>
            <p className="eyebrow">On the bench</p>
            <h2>Bold in black.</h2>
            <p>
              Handcrafted leaf details with a touch of earthy elegance — traditional art with a
              quieter, modern line. This photograph is from the studio’s own Instagram.
            </p>
            <Link className="btn ink" href="/shop/bold-black-leaf">
              View the leaf set
            </Link>
          </div>
        </div>
      </section>

      <section className="page">
        <div className="wrap split">
          <div>
            <p className="eyebrow">How an order works</p>
            <h2>From the studio to your door</h2>
          </div>
          <ol className="steps">
            <li>
              <strong>Choose</strong>
              <span>A set from the shop, or a custom colour with a ₹500 design deposit.</span>
            </li>
            <li>
              <strong>Pay</strong>
              <span>UPI, cards, and netbanking. The studio sees the order as soon as it is paid.</span>
            </li>
            <li>
              <strong>Receive</strong>
              <span>Handmade pieces leave Bengaluru in 3–5 working days, packed for the address you give.</span>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
