# ClawGuru – working ZIP (Vercel + Netlify)

Next.js **14.2.21** pinned, React 18.2.

This is a minimal, **actually-working** version:
- Pricing page + Stripe Checkout
- Success page + **Activate Access**
- Access cookie (`claw_access`) signed with `ACCESS_TOKEN_SECRET`
- Gated `/dashboard`
- Gated downloads via `/api/download?key=sprint-pack|incident-kit`
- Stripe Billing Portal `/api/stripe/portal`
- Optional Stripe webhook `/api/stripe/webhook`
- Optional Gemini copilot (set `GEMINI_API_KEY`)

## Local run
```bash
cp .env.example .env.local
npm i
npm run dev
```

## ENV (required)
- `NEXT_PUBLIC_SITE_URL` (e.g. http://localhost:3000 or your Netlify URL)
- `STRIPE_SECRET_KEY` (sk_test_... or sk_live_...)
- `ACCESS_TOKEN_SECRET` (random long string, used to sign cookie)
- `STRIPE_PRICE_PRO` (price_... for Pro)
Optional:
- `STRIPE_PRICE_TEAM`, `STRIPE_PRICE_DAYPASS`
- `STRIPE_WEBHOOK_SECRET` (whsec_...) if you enable webhooks
- `STRIPE_PORTAL_RETURN_URL` (defaults to `${NEXT_PUBLIC_SITE_URL}/dashboard`)
- `GEMINI_API_KEY` (+ optional `GEMINI_MODEL`)

## Replace products
These are placeholders (replace with real files):
- `private_downloads/sprint-pack.pdf`
- `private_downloads/incident-kit.zip`

Free lead magnet is real:
- `public/downloads/clawguru-launch-pack.pdf`

## Routes
- `/pricing` plans
- `/success` after Stripe, with activate button
- `/dashboard` gated
- `/check` simple check
- `/copilot` runbook copilot (Gemini optional)

## Deploy
### Vercel
Import repo, set env vars, deploy.

### Netlify
Build: `npm run build`
Publish: `.next`
Plugin: `@netlify/plugin-nextjs` (already in netlify.toml)

Set env vars in **Production** (and ensure scopes include Functions/Runtime where needed).
