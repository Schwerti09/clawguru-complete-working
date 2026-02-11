import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyAccessToken } from "@/lib/access";
import { getStripe } from "@/lib/stripe";
import { getSiteUrl } from "@/lib/origin";

export async function GET() {
  const token = cookies().get("claw_access")?.value || "";
  const payload = token ? verifyAccessToken(token) : null;
  if (!payload) return NextResponse.json({ error: "not_authorized" }, { status: 401 });

  const stripe = getStripe();

  // Best effort: if payload.sub is not a real customer, portal may fail.
  const customer = payload.sub.startsWith("cus_") ? payload.sub : undefined;
  if (!customer) return NextResponse.json({ error: "no_customer_on_token" }, { status: 400 });

  const site = getSiteUrl();
  const returnUrl = process.env.STRIPE_PORTAL_RETURN_URL || `${site}/dashboard`;

  const session = await stripe.billingPortal.sessions.create({
    customer,
    return_url: returnUrl,
  });

  return NextResponse.redirect(session.url, 303);
}
