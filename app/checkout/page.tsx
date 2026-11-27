import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <section className="page">
      <div className="wrap">
        <CheckoutForm />
      </div>
    </section>
  );
}
