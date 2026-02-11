import Stripe from "stripe";

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Missing STRIPE_SECRET_KEY");
  return new Stripe(key, { apiVersion: "2024-06-20" });
}

export function getPriceId(plan: string) {
  if (plan === "pro") return process.env.STRIPE_PRICE_PRO;
  if (plan === "team") return process.env.STRIPE_PRICE_TEAM;
  if (plan === "daypass") return process.env.STRIPE_PRICE_DAYPASS;
  return undefined;
}
