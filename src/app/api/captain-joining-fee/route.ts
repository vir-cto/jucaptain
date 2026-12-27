import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/server/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODULES = new Set(["RENTALS", "LOGISTICS", "PACKERS"]);

export async function GET(request: Request) {
  try {
    const header = request.headers.get("authorization") ?? "";
    const match = /^Bearer (.+)$/i.exec(header);
    if (!match) return NextResponse.json({ error: "Sign in to continue." }, { status: 401 });
    await adminAuth().verifyIdToken(match[1]);
    const moduleId = (new URL(request.url).searchParams.get("moduleId") ?? "").trim().toUpperCase();
    if (!MODULES.has(moduleId)) return NextResponse.json({ error: "Invalid module." }, { status: 400 });
    const snap = await adminDb().collection("vendor_joining_fee_config").doc(moduleId).get();
    const amountPaise = Math.trunc(Number(snap.data()?.amountPaise ?? 0));
    if (!snap.exists || snap.data()?.enabled === false || amountPaise < 100) {
      return NextResponse.json({ error: "The joining fee is not configured for this module." }, { status: 409 });
    }
    return NextResponse.json({ moduleId, amountPaise, currency: "INR" });
  } catch (error) {
    console.error("[captain-joining-fee]", error);
    return NextResponse.json({ error: "The joining fee could not be loaded." }, { status: 500 });
  }
}
