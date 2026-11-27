import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
import { quote } from "@/lib/pricing";
import { newId, parseCustomer, parseItems, paymentsConfigured, saveOrder } from "@/lib/store";
import type { Order, OrderItem } from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The checkout could not be read." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "The checkout could not be read." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const parsedItems = parseItems(record);
  if (typeof parsedItems === "string") {
    return NextResponse.json({ error: parsedItems }, { status: 400 });
  }
  const customer = parseCustomer(record);
  if (typeof customer === "string") {
    return NextResponse.json({ error: customer }, { status: 400 });
  }

  const items: OrderItem[] = [];
  for (const line of parsedItems) {
    const product = getProduct(line.slug);
    if (!product) return NextResponse.json({ error: "A piece in the cart is no longer available." }, { status: 400 });
    items.push({ slug: product.slug, name: product.name, price: product.price, qty: line.qty });
  }

  const totals = quote(items);
  const live = paymentsConfigured();
  const order: Order = {
    id: newId("WM"),
    createdAt: new Date().toISOString(),
    status: "pending",
    mode: live ? "razorpay" : "preview",
    items,
    customer,
    ...totals,
  };

  let razorpay: { keyId: string; orderId: string; amount: number } | undefined;

  if (live) {
    const keyId = process.env.RAZORPAY_KEY_ID!;
    const secret = process.env.RAZORPAY_KEY_SECRET!;
    const auth = Buffer.from(`${keyId}:${secret}`).toString("base64");
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: totals.total * 100,
        currency: "INR",
        receipt: order.id,
        notes: { name: customer.name, phone: customer.phone },
      }),
    });
    const payload = (await response.json()) as { id?: string; error?: { description?: string } };
    if (!response.ok || !payload.id) {
      return NextResponse.json(
        { error: payload.error?.description || "Razorpay did not open an order." },
        { status: 502 },
      );
    }
    order.payment = { provider: "razorpay", razorpayOrderId: payload.id };
    razorpay = { keyId, orderId: payload.id, amount: totals.total * 100 };
  }

  await saveOrder(order);

  return NextResponse.json({
    mode: order.mode,
    order: {
      id: order.id,
      total: order.total,
      subtotal: order.subtotal,
      shipping: order.shipping,
      items: order.items,
    },
    razorpay,
  });
}
