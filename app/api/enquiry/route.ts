import { NextResponse } from "next/server";
import { cleanText, saveEnquiry } from "@/lib/store";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "The message could not be read." }, { status: 400 });
  }

  const name = cleanText(body.name, 80);
  const phone = cleanText(body.phone, 15).replace(/\s/g, "");
  const email = cleanText(body.email, 120);
  const message = cleanText(body.message, 800);

  if (name.length < 2) return NextResponse.json({ error: "Add your name." }, { status: 400 });
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ error: "Add a 10-digit Indian mobile number." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Add an email." }, { status: 400 });
  }
  if (message.length < 5) return NextResponse.json({ error: "Write a short message." }, { status: 400 });

  const enquiry = await saveEnquiry({ name, phone, email, message });
  return NextResponse.json({ id: enquiry.id });
}
