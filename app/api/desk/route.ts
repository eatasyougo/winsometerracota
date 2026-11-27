import { NextResponse } from "next/server";
import { adminOk, readDesk } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: "Set ADMIN_PASSWORD before opening the studio desk." },
      { status: 503 },
    );
  }
  if (!adminOk(request.headers.get("x-admin-password"))) {
    return NextResponse.json({ error: "That password did not match." }, { status: 401 });
  }
  const desk = await readDesk();
  return NextResponse.json(desk);
}
