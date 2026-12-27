import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const orderId = new URL(req.url).searchParams.get("order_id");
  const keyId = process.env.RAZORPAY_KEY_ID ?? "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET ?? "";
  if (!orderId || !keyId || !keySecret) {
    return NextResponse.json({ message: "Payment could not be verified." }, { status: 400 });
  }
  const r = await fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}/payments`, {
    headers: { Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}` },
  });
  const json = await r.json().catch(() => ({}));
  const paid = Array.isArray(json.items) && json.items.some((item: { status?: string }) => item.status === "captured");
  return NextResponse.json({ status: paid ? "PAID" : "PENDING" });
}
