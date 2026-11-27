"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { STATES } from "@/lib/india";
import { formatINR, quote } from "@/lib/pricing";
import { getProduct } from "@/lib/products";
import { previewHostMessage, publicPath } from "@/lib/publicPath";
import { useCart } from "./cart";

type PayMode = "razorpay" | "preview";

type RazorpaySuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayInstance = { open: () => void };

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadRazorpay() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const empty = {
  name: "",
  phone: "",
  email: "",
  line1: "",
  line2: "",
  city: "",
  state: "Karnataka",
  pincode: "",
  note: "",
};

export function CheckoutForm() {
  const router = useRouter();
  const { lines, ready, clear } = useCart();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const note = sessionStorage.getItem("winsome-note");
    if (note) setForm((current) => ({ ...current, note }));
  }, []);

  const resolved = useMemo(
    () =>
      lines
        .map((line) => {
          const product = getProduct(line.slug);
          return product ? { ...line, product } : null;
        })
        .filter((line) => line !== null),
    [lines],
  );
  const totals = quote(resolved.map((line) => ({ price: line.product.price, qty: line.qty })));

  function update(key: keyof typeof empty, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function verify(payload: Record<string, unknown>) {
    const response = await fetch(publicPath("/api/verify"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string; id?: string };
    if (!response.ok || !data.id) {
      throw new Error(response.status === 404 ? previewHostMessage : data.error || "Payment could not be confirmed.");
    }
    sessionStorage.removeItem("winsome-note");
    clear();
    router.push(`/order/${data.id}`);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch(publicPath("/api/checkout"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: resolved.map((line) => ({ slug: line.slug, qty: line.qty })),
          ...form,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        mode?: PayMode;
        order?: { id: string; total: number };
        razorpay?: { keyId: string; orderId: string; amount: number };
      };
      if (!response.ok || !data.order || !data.mode) {
        throw new Error(response.status === 404 ? previewHostMessage : data.error || "Could not start checkout.");
      }

      if (data.mode === "preview") {
        await verify({ id: data.order.id, sample: true });
        return;
      }

      const loaded = await loadRazorpay();
      if (!loaded || !window.Razorpay || !data.razorpay) {
        throw new Error("Razorpay could not be opened. Check the keys and try again.");
      }

      const checkout = new window.Razorpay({
        key: data.razorpay.keyId,
        amount: data.razorpay.amount,
        currency: "INR",
        name: "Winsome",
        description: "Terracotta jewellery",
        order_id: data.razorpay.orderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#9c4a32" },
        handler: (payment: RazorpaySuccess) => {
          verify({
            id: data.order!.id,
            razorpay_order_id: payment.razorpay_order_id,
            razorpay_payment_id: payment.razorpay_payment_id,
            razorpay_signature: payment.razorpay_signature,
          }).catch((reason: Error) => {
            setBusy(false);
            setError(reason.message);
          });
        },
        modal: {
          ondismiss: () => {
            setBusy(false);
            setError("Payment was closed before it finished. Your order is saved as unpaid.");
          },
        },
      });
      checkout.open();
    } catch (reason) {
      setBusy(false);
      setError(reason instanceof Error ? reason.message : "Something went wrong.");
    }
  }

  if (!ready) return <p className="muted">Preparing checkout…</p>;

  if (resolved.length === 0) {
    return (
      <div className="empty">
        <h1>Nothing to pay for yet</h1>
        <a className="btn ink" href={publicPath("/shop")}>
          Return to the shop
        </a>
      </div>
    );
  }

  return (
    <form className="checkout" onSubmit={onSubmit}>
      <div className="stack">
        <h1>Checkout</h1>
        <p className="muted">
          Prices are sample catalogue rates. Shipping is calculated for an address in India.
        </p>
        <div className="fields">
          <label>
            Full name
            <input required value={form.name} onChange={(event) => update("name", event.target.value)} />
          </label>
          <label>
            Mobile / WhatsApp
            <input
              required
              inputMode="numeric"
              autoComplete="tel"
              placeholder="10-digit mobile"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
            />
          </label>
          <label className="span-2">
            Email
            <input
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
            />
          </label>
          <label className="span-2">
            Address
            <input
              required
              autoComplete="address-line1"
              value={form.line1}
              onChange={(event) => update("line1", event.target.value)}
            />
          </label>
          <label className="span-2">
            Apartment, landmark
            <input
              autoComplete="address-line2"
              value={form.line2}
              onChange={(event) => update("line2", event.target.value)}
            />
          </label>
          <label>
            City
            <input required value={form.city} onChange={(event) => update("city", event.target.value)} />
          </label>
          <label>
            State
            <select required value={form.state} onChange={(event) => update("state", event.target.value)}>
              {STATES.map((state) => (
                <option key={state}>{state}</option>
              ))}
            </select>
          </label>
          <label>
            PIN code
            <input
              required
              inputMode="numeric"
              autoComplete="postal-code"
              value={form.pincode}
              onChange={(event) => update("pincode", event.target.value)}
            />
          </label>
          <label className="span-2">
            Note for the studio
            <textarea
              rows={4}
              value={form.note}
              onChange={(event) => update("note", event.target.value)}
              placeholder="Colours, occasion, or a custom request"
            />
          </label>
        </div>
        {error && (
          <p className="alert" role="alert">
            {error}
          </p>
        )}
        <button className="btn ink" type="submit" disabled={busy}>
          {busy ? "Opening payment…" : `Pay ${formatINR(totals.total)}`}
        </button>
        <p className="fine">
          With Razorpay keys in place, this opens UPI, cards, and netbanking. On this preview, no
          charge is made — the button records a sample paid order so the full flow can be shown.
        </p>
      </div>
      <aside className="summary">
        <h2>Your order</h2>
        <ul>
          {resolved.map((line) => (
            <li key={line.slug}>
              <span>
                {line.product.name} × {line.qty}
              </span>
              <span>{formatINR(line.product.price * line.qty)}</span>
            </li>
          ))}
        </ul>
        <p>
          <span>Shipping</span>
          <span>{totals.shipping === 0 ? "Free" : formatINR(totals.shipping)}</span>
        </p>
        <p className="total">
          <span>Due now</span>
          <span>{formatINR(totals.total)}</span>
        </p>
        {resolved.some((line) => line.slug === "custom-deposit") && (
          <p className="fine">
            The custom deposit holds the design. The balance is agreed before painting and collected
            when the piece is ready.
          </p>
        )}
      </aside>
    </form>
  );
}
