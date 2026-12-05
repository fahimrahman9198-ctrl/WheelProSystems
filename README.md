# WheelPro Systems — website

One-page marketing site for WheelPro Systems. Plan and specs: [PLAN.md](PLAN.md), [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md), [REQUIREMENTS.md](REQUIREMENTS.md).

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. Add `?shop=Ace%20Wheels` to the URL to see the personalised outreach version.

## Configure

Copy `.env.example` to `.env.local` and fill in:

- `RESEND_API_KEY` and optionally `CONTACT_FROM`: enable the meeting request form, which goes to the contact address in `lib/contact.ts`. With no API key, the site displays a direct email link instead.

## Still to replace before launch

- Western Wheelcraft owner quote and real result numbers (`components/case-study.tsx`).
- FAQ answers: launch time, ownership, Stripe, pricing (`components/faq.tsx`).
- Sample prices and the $600 / 10-leads example (`lib/sample-job.ts`, `components/numbers/numbers.tsx`).
