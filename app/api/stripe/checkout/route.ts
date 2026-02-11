import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/origin";
import { getStripe, getPriceId } from "@/lib/stripe";

export async function POST(req: Request) {
  const form = await req.formData();
  const plan = String(form.get("plan") || "pro");

  const price = getPriceId(plan);
  if (!price) {
    return NextResponse.json({ error: "missing_price_for_plan", plan }, { status: 400 });
  }

  const stripe = getStripe();
  const site = getSiteUrl();

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price, quantity: 1 }],
    success_url: `${site}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${site}/pricing`,
    metadata: { plan },
  });

  return NextResponse.redirect(session.url!, 303);
}
