import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getStripe } from "@/lib/stripe";
import { signAccessToken } from "@/lib/access";
import { getSiteUrl } from "@/lib/origin";

export async function POST(req: Request) {
  const form = await req.formData();
  const sessionId = String(form.get("session_id") || "");
  if (!sessionId) return NextResponse.json({ error: "missing_session_id" }, { status: 400 });

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (!session || session.payment_status !== "paid") {
    return NextResponse.json({ error: "not_paid" }, { status: 402 });
  }

  const plan = (session.metadata?.plan as any) || "pro";
  const sub = String(session.customer || sessionId);

  // default: 30 days access for this minimal build
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30;
  const token = signAccessToken({ sub, plan, exp });

  cookies().set("claw_access", token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  const site = getSiteUrl();
  return NextResponse.redirect(`${site}/dashboard`, 303);
}
