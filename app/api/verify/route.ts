import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { getOrder, paymentsConfigured, updateOrder } from "@/lib/store";

function signatureOk(orderId: string, paymentId: string, signature: string) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Payment confirmation could not be read." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id : "";
  const order = await getOrder(id);
  if (!order) return NextResponse.json({ error: "That order was not found." }, { status: 404 });
  if (order.status === "paid") return NextResponse.json({ id: order.id });

  if (body.sample === true) {
    if (paymentsConfigured() || order.mode !== "preview") {
      return NextResponse.json({ error: "A sample payment is not available on this shop." }, { status: 400 });
    }
    const updated = await updateOrder(id, (current) => ({
      ...current,
      status: "paid",
      payment: { provider: "sample" },
    }));
    return NextResponse.json({ id: updated?.id });
  }

  const razorpayOrderId = typeof body.razorpay_order_id === "string" ? body.razorpay_order_id : "";
  const razorpayPaymentId = typeof body.razorpay_payment_id === "string" ? body.razorpay_payment_id : "";
  const razorpaySignature = typeof body.razorpay_signature === "string" ? body.razorpay_signature : "";

  if (
    !razorpayOrderId ||
    !razorpayPaymentId ||
    !razorpaySignature ||
    order.payment?.razorpayOrderId !== razorpayOrderId ||
    !signatureOk(razorpayOrderId, razorpayPaymentId, razorpaySignature)
  ) {
    return NextResponse.json({ error: "The payment signature did not match." }, { status: 400 });
  }

  const updated = await updateOrder(id, (current) => ({
    ...current,
    status: "paid",
    payment: {
      provider: "razorpay",
      razorpayOrderId,
      razorpayPaymentId,
    },
  }));

  return NextResponse.json({ id: updated?.id });
}
