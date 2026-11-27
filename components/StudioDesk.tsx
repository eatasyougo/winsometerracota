"use client";

import { useState } from "react";
import { formatINR } from "@/lib/pricing";
import { previewHostMessage, publicPath } from "@/lib/publicPath";
import type { Enquiry, Order } from "@/lib/types";

export function StudioDesk() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [error, setError] = useState("");

  async function load(secret: string) {
    setError("");
    const response = await fetch(publicPath("/api/desk"), {
      headers: { "x-admin-password": secret },
    });
    const data = (await response.json().catch(() => ({}))) as {
      error?: string;
      orders?: Order[];
      enquiries?: Enquiry[];
    };
    if (!response.ok || !data.orders || !data.enquiries) {
      setError(response.status === 404 ? previewHostMessage : data.error || "Could not open the desk.");
      return;
    }
    setAuthed(secret);
    setOrders(data.orders);
    setEnquiries(data.enquiries);
  }

  if (!authed) {
    return (
      <form
        className="stack narrow"
        onSubmit={(event) => {
          event.preventDefault();
          load(password);
        }}
      >
        <label>
          Studio password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        {error && (
          <p className="alert" role="alert">
            {error}
          </p>
        )}
        <button className="btn ink" type="submit">
          Open the desk
        </button>
      </form>
    );
  }

  return (
    <div className="stack">
      <section>
        <h2>Orders</h2>
        {orders.length === 0 && <p className="muted">No orders yet.</p>}
        <div className="desk-list">
          {orders.map((order) => (
            <article key={order.id}>
              <header>
                <strong>{order.id}</strong>
                <span className={order.status === "paid" ? "badge paid" : "badge"}>
                  {order.status === "paid"
                    ? order.payment?.provider === "sample"
                      ? "Sample paid"
                      : "Paid"
                    : "Unpaid"}
                </span>
              </header>
              <p>
                {new Date(order.createdAt).toLocaleString("en-IN")} · {formatINR(order.total)} ·{" "}
                {order.customer.city}
              </p>
              <p>{order.items.map((item) => `${item.name} × ${item.qty}`).join(", ")}</p>
              <p className="muted">
                {order.customer.name} · {order.customer.phone} · {order.customer.email}
              </p>
              <p className="muted">
                {order.customer.line1}
                {order.customer.line2 ? `, ${order.customer.line2}` : ""}, {order.customer.city},{" "}
                {order.customer.state} {order.customer.pincode}
              </p>
              {order.customer.note && <p>Note: {order.customer.note}</p>}
              {order.payment?.razorpayPaymentId && (
                <p className="fine">Razorpay {order.payment.razorpayPaymentId}</p>
              )}
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>Enquiries</h2>
        {enquiries.length === 0 && <p className="muted">No messages yet.</p>}
        <div className="desk-list">
          {enquiries.map((enquiry) => (
            <article key={enquiry.id}>
              <header>
                <strong>{enquiry.name}</strong>
                <span className="fine">{enquiry.id}</span>
              </header>
              <p className="muted">
                {enquiry.phone} · {enquiry.email}
              </p>
              <p>{enquiry.message}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
