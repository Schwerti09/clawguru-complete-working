import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getStripe } from "@/lib/stripe";

// Optional webhook. You can enable it in Stripe and set STRIPE_WEBHOOK_SECRET.
// This minimal build only ACKs events.
export async function POST(req: Request) {
  const stripe = getStripe();
  const sig = headers().get("stripe-signature");
  const whsec = process.env.STRIPE_WEBHOOK_SECRET;

  const body = await req.text();

  if (whsec && sig) {
    try {
      stripe.webhooks.constructEvent(body, sig, whsec);
    } catch (e: any) {
      return NextResponse.json({ error: "invalid_signature", message: e?.message }, { status: 400 });
    }
  }

  return NextResponse.json({ received: true });
}
