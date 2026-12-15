# RevWise website - repo guide

The public site for RevWise: Sam Madura gets independent flower shops more Google reviews.
Production: https://getrevwise.com (Vercel project `revwise-rebuild`).

The site was reset on 2026-12-14 to one page plus a booking page. The plan, the offer and the
look are decided in Sam's vault, not here. Read these before changing copy or design:

- `REVWISE LLC/Focus Plan.md` section 5A: the homepage spec (7 sections, about 1,000 words).
- `Design.md` (vault root): colors, the four type sizes, layout rules, the pre-ship checklist.
- `Voice.md` and `REVWISE LLC/RevWise/marketing/revwise-voice.md`: plain English, Sam's first
  person ("I", never "we") on every line of the homepage, no em dashes (use ` - `).
- `REVWISE LLC/RevWise/marketing/proof-bank.md`: what proof may be shown and how.

## Stack

Next.js 15 (App Router), TypeScript strict, React 18, Tailwind 3.4 (used lightly; most styling
is plain CSS in `app/globals.css`), nodemailer, `@vercel/analytics`. Fonts are Geist and Geist
Mono through `next/font/google`.

```bash
npm run dev       # dev server on :3000
npm run build     # production build, also typechecks and lints
npm run lint
npm run start
```

## Routes

Only these pages exist: `/`, `/book`, `/terms-and-conditions`, `/privacy-policy`.
Every older address redirects to one of them in `next.config.js`. Nothing redirects off the
domain. The legal page addresses must not change: carrier and ad registrations cite them.

```
app/
  layout.tsx               header, footer, fonts, metadata, JSON-LD, analytics, Meta Pixel
  page.tsx                 the homepage (7 sections)
  book/page.tsx            calendar if NEXT_PUBLIC_BOOKING_URL is set, else the lead form
  opengraph-image.tsx      share image, drawn at build time
  api/lead/route.ts        takes the form, emails Sam (and Telegram), fails loudly
  api/audit/*              old audit endpoints, left as they were
  terms-and-conditions/  privacy-policy/
components/
  LeadForm.tsx             the 4-field form (client). Posts to /api/lead, then shows BookingStep
  BookingStep.tsx          calendar frame, or "Got it. I'll call you" when no calendar is set
  SmsText.tsx              the customer text, word for word from the app's template
  ReviewReceipt.tsx        one Google review
  MetaPixel.tsx            dormant until NEXT_PUBLIC_META_PIXEL_ID is set
  layout/Header.tsx  layout/Footer.tsx
lib/
  proof.ts                 EVERY proof number, date, quote and review. Change them only here
  offer.ts                 price, terms, competitor line, phone, email, order systems
```

## Rules that are easy to break

- Proof is real or it is not shown. No invented shops, no composite quotes, no ranking or
  dollar claims. Google reviews are copied character for character, typos included.
- The Bronx shop stays unnamed.
- The customer text in `SmsText.tsx` must match the app's template
  (`GHL-Rebuild/src/workflows/ongoing-review-request.js`).
- Only list an order system in `lib/offer.ts` once the app supports it
  (`GHL-Rebuild/src/order-systems.js`).
- The lead form never reports success for a lead that was not handed over, and never puts a
  lead's details in an address.
- No links to Sam's personal site or to the Openflower site.

## Environment variables

- `GMAIL_USER`, `GMAIL_APP_PASSWORD`: the mailbox that sends lead emails (and the old audit
  emails). Without them, and without Telegram, the form shows "call or text me" instead.
- `LEAD_NOTIFY_EMAIL`: optional. Where lead emails go. Defaults to sam@getrevwise.com.
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_NOTIFY_CHAT_ID`: optional second channel for leads.
- `NEXT_PUBLIC_BOOKING_URL`: optional https address of the calendar to embed. Read at build
  time. Unset means no calendar is shown anywhere.
- `NEXT_PUBLIC_META_PIXEL_ID`: optional. Turns the Meta Pixel on. The form fires `Lead`.
- `GOOGLE_PLACES_API_KEY`, `AUDIT_CC_EMAIL`: used only by the old `/api/audit` endpoints.

The other markdown files at the repo root (README, DEPLOYMENT, QUICKSTART, PROJECT_SUMMARY,
START_HERE) and `docs/plans/` describe earlier versions of the site.
