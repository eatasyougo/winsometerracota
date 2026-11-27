import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatINR } from "@/lib/pricing";
import { getOrder } from "@/lib/store";

export const metadata: Metadata = { title: "Order" };

export function generateStaticParams() {
  return process.env.STATIC_EXPORT === "1" ? [{ id: "sample" }] : [];
}

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (process.env.STATIC_EXPORT === "1") {
    return (
      <section className="page">
        <div className="wrap narrow">
          <p className="eyebrow">Order received</p>
          <h1>Receipts stay on the studio computer.</h1>
          <p className="lede">
            This public copy shows the shop and the walkthrough. A paid order, including the sample
            payment that does not charge a card, is on the buyer path of the walkthrough.
          </p>
          <Link className="btn ink" href="/preview">
            Open the walkthrough
          </Link>
        </div>
      </section>
    );
  }
  const order = await getOrder(id);
  if (!order) notFound();

  const paid = order.status === "paid";
  const sample = order.payment?.provider === "sample";

  return (
    <section className="page">
      <div className="wrap narrow">
        <p className="eyebrow">{paid ? "Order received" : "Payment incomplete"}</p>
        <h1>{paid ? "Thank you. The studio has this." : "This order is not paid yet."}</h1>
        <p className="lede">
          {paid
            ? sample
              ? "This was a sample payment for the presentation. No UPI account or card was charged."
              : "Payment is confirmed. Renuka will pack the piece and send it to the address below."
            : "The payment window was closed before Razorpay confirmed it. You can return to the shop and try again."}
        </p>
        <div className="summary">
          <p>
            <span>Order</span>
            <span>{order.id}</span>
          </p>
          <ul>
            {order.items.map((item) => (
              <li key={item.slug}>
                <span>
                  {item.name} × {item.qty}
                </span>
                <span>{formatINR(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <p>
            <span>Shipping</span>
            <span>{order.shipping === 0 ? "Free" : formatINR(order.shipping)}</span>
          </p>
          <p className="total">
            <span>Total</span>
            <span>{formatINR(order.total)}</span>
          </p>
          {paid && (
            <p className="fine">
              {order.customer.name}, {order.customer.line1}, {order.customer.city}{" "}
              {order.customer.pincode}. Dispatch in 3–5 working days.
            </p>
          )}
          {order.payment?.razorpayPaymentId && (
            <p className="fine">Payment {order.payment.razorpayPaymentId}</p>
          )}
        </div>
        <Link className="btn ghost" href="/shop">
          Back to the shop
        </Link>
      </div>
    </section>
  );
}
