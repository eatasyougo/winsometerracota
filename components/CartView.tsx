"use client";

import Link from "next/link";
import { formatINR, quote } from "@/lib/pricing";
import { getProduct } from "@/lib/products";
import { useCart } from "./cart";

export function CartView() {
  const { lines, ready, setQty, remove } = useCart();
  const resolved = lines
    .map((line) => {
      const product = getProduct(line.slug);
      return product ? { ...line, product } : null;
    })
    .filter((line) => line !== null);

  if (!ready) return <p className="muted">Opening your cart…</p>;

  if (resolved.length === 0) {
    return (
      <div className="empty">
        <h1>Your cart is empty</h1>
        <p>Necklace sets and jhumkas are waiting in the shop.</p>
        <Link className="btn ink" href="/shop">
          Shop the collection
        </Link>
      </div>
    );
  }

  const totals = quote(resolved.map((line) => ({ price: line.product.price, qty: line.qty })));

  return (
    <div className="cart-layout">
      <ul className="cart-lines">
        {resolved.map((line) => (
          <li key={line.slug}>
            <div>
              <h2>
                <Link href={line.product.hidden ? "/custom" : `/shop/${line.slug}`}>
                  {line.product.name}
                </Link>
              </h2>
              <p className="muted">{line.product.blurb}</p>
              <button className="text-button" type="button" onClick={() => remove(line.slug)}>
                Remove
              </button>
            </div>
            <label>
              Qty
              <select
                value={line.qty}
                onChange={(event) => setQty(line.slug, Number(event.target.value))}
              >
                {[1, 2, 3, 4, 5].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <p className="price">{formatINR(line.product.price * line.qty)}</p>
          </li>
        ))}
      </ul>
      <aside className="summary">
        <h2>Summary</h2>
        <p>
          <span>Subtotal</span>
          <span>{formatINR(totals.subtotal)}</span>
        </p>
        <p>
          <span>Shipping</span>
          <span>{totals.shipping === 0 ? "Free" : formatINR(totals.shipping)}</span>
        </p>
        <p className="total">
          <span>Total</span>
          <span>{formatINR(totals.total)}</span>
        </p>
        <p className="fine">
          Free shipping over ₹1,499. Pieces are made to order and leave the studio in 3–5 working days.
        </p>
        <Link className="btn ink" href="/checkout">
          Checkout
        </Link>
      </aside>
    </div>
  );
}
