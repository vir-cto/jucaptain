import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return NextResponse.json({ message: "Razorpay keys are missing." }, { status: 500 });
  }
  const { uid, amountRupees, phone } = await req.json();
  const digits = String(phone ?? "").replace(/\D/g, "").slice(-10);
  if (digits.length !== 10) {
    return NextResponse.json({ message: "A 10-digit mobile number is needed to pay." }, { status: 400 });
  }
  const amountPaise = Math.round(Number(amountRupees) * 100);
  if (amountPaise < 100) return NextResponse.json({ message: "Invalid amount." }, { status: 400 });
  const receipt = `JOIN_${String(uid).replace(/[^a-zA-Z0-9]/g, "").slice(0, 12)}_${Date.now()}`.slice(0, 40);
  const r = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: amountPaise,
      currency: "INR",
      receipt,
      notes: { purpose: "CAPTAIN_JOINING_FEE", captainId: String(uid) },
    }),
  });
  const json = await r.json().catch(() => ({}));
  if (!r.ok || !json.id) {
    return NextResponse.json({ message: json?.error?.description ?? "Could not start the payment." }, { status: 502 });
  }
  return NextResponse.json({ orderId: json.id, keyId, amountPaise });
}
