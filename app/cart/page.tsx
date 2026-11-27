import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <section className="page">
      <div className="wrap">
        <p className="eyebrow">Cart</p>
        <CartView />
      </div>
    </section>
  );
}
