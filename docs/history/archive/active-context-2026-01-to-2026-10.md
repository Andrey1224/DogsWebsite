# Active Context Archive (January – October 2026)

> **Historical Engineering Archive (read-only).** Archived from `memory-bank/activeContext.md` on 2026-12-24 during Memory Bank compaction.
>
> - Current engineering state: [`memory-bank/activeContext.md`](../../../memory-bank/activeContext.md)
> - Current business/marketing priorities (when sibling Obsidian vault exists): `../Exotic-Bulldog-Legacy/AGENTS.md` and `../Exotic-Bulldog-Legacy/Текущий статус (Handoff).md`
> - **Do not** treat archived goals below (e.g., `P12` Meta Ads launch, `Batch 2C Cullman` as immediate next step, or legacy Jun–Aug Next Steps) as active priorities.

---

## Archived Goals (`P0`–`P12`, legacy pre-Obsidian list)

- **P0**: Adopt Memory Bank standards for AI context persistence.
- **P1**: Unify documentation entry points to reduce duplication.
- **P2**: Automate documentation integrity (link checking).
- **P3**: Temporarily pause customer reservations until Stripe customer setup is complete.
- **P4**: Disable intro screen so the home page loads immediately.
- **P5**: Disable promotional modal on production via env variable.
- **P6**: Harden live Stripe rollout with a server-side reservation kill switch.
- **P7**: Support temporary server-side Stripe deposit amount for live $1 payment verification.
- **P8**: Correct live local SEO copy around Falkville/Cullman service areas.
- **P9**: Keep sold puppy profiles public and indexable while blocking reservations.
- **P10**: Disable the unused Crisp live chat without loading its client script.
- **P11**: Add a "Pay Full" option (Stripe-only) alongside the existing deposit reservation flow.
- **P12**: Prepare the site for a Meta ads launch targeting Sunny/Dory — accurate legal pages, reservation-process copy, softened marketing/medical claims, restructured CTAs, and a non-opt-in contact form. _(Note: Meta Ads launch subsequently deferred 90+ days in Obsidian decision `EBL-D-009`.)_

---

## Historical Engineering Log (October 5, 2026 – January 10, 2026)

### Oct 5, 2026 — `/locations/birmingham-al` SEO Restructure (Batch 2B, PR #26)

- Implemented `docs/seo/tasks/birmingham-location-page-batch-2b-2026-10-05.md` (Birmingham-only scope of `docs/seo/landing-page-improvement-plan-2026-10-04.md`); did **not** touch Huntsville, Cullman, or Decatur.
- Verified `$300` deposit matches `DEFAULT_FIXED_DEPOSIT = 300` in `lib/payments/deposit.ts` and `/terms`.
- Updated Birmingham entry in `lib/data/locations.ts` (`metaDescription`, `heroTitle`, `heroText`, reordered `deliveryOptions` Pickup → Ground Transport → Flight Nanny with qualified wording, 5-item FAQ verbatim, `familyNote` renamed to "Before You Choose a Puppy" linking to `/puppies`, `/blog/choose-healthy-bulldog-puppy-health-tests`, `/reviews`, `/contact`, `/terms`; reordered `nearbyAreas` to Hoover, Homewood, Vestavia Hills, Mountain Brook, Pelham, Trussville; left `metaTitle` and `localContext` unchanged).
- Added optional `availableHeading`/`availableIntro` fields in `lib/data/locations.ts` and `app/(site)/(chrome)/locations/[slug]/page.tsx`.
- Merged `dev` → `main` via PR `#26` (commit `2c19cb3`, merge `75014e1`), deployed to Vercel prod Oct 5, 2026; GSC Live Test passed Oct 5 12:51 PM CT, Request Indexing submitted once.
- Pre-change baseline: `1` click, `214` impressions, `0.47%` CTR, avg pos `22.5`. Tests: 844 passed / 12 skipped (37/37 in location page test).

### Oct 5, 2026 — Admin E2E Mutation-Safety Fix

- Fixed `tests/e2e/admin.spec.ts` (`'admin can change puppy status and it reflects on public site'`): previously mutated "first row" and left real puppy `Nippet` stuck in `reserved` status in production (fixed via direct SQL after confirming 0 rows in `reservations`/`webhook_events`).
- Now **skipped by default** unless `E2E_ALLOW_ADMIN_MUTATIONS=true`, `E2E_TEST_PUPPY_SLUG`, and allowlisted `E2E_TEST_SUPABASE_PROJECT_REF` are all explicitly provided; reloads `/admin/puppies` to confirm persistence; restores in `try/finally` with `retries: 0`.

### Oct 4–5, 2026 — `/puppies` SEO Restructure (Batch 1) & Research Briefs

- Deployed Batch 1 `/puppies` availability-first layout (Oct 4, 2026): compact hero → filters → Available Now / Upcoming Litters / Past Puppies → 4-step process → 4-item FAQ with matching `FAQPage` JSON-LD → Pickup & Delivery → SEO links.
- Title/H1: `Available French & English Bulldog Puppies in Alabama`. Separate unfiltered `getFilteredPuppies({})` call (`hasGlobalAvailable`) drives hero copy/CTA (`/puppies?status=available#available-now`). Added `bucketPuppiesByStatus()` in `lib/supabase/queries.ts`.
- Noted open copy mismatch: `/puppies` Pickup & Delivery says "North Alabama" while `/terms`/`/faq` describe Southeast-wide flight-nanny delivery.
- Added `docs/seo/landing-page-improvement-plan-2026-10-04.md`, `docs/seo/research/french-bulldog-color-genetics-article-brief-2026-10-04.md`, and unpublished draft `french-bulldog-colors-genetics-article-draft-2026-10-04.md`.
- Published `/blog/french-bulldog-vs-english-bulldog` (from `Task12.md`) with `FrenchEnglish.png` cover and interactive 6-question quiz (808 unit tests, 34 Playwright passed / 3 skipped).

### Sep 8–19, 2026 — SEO Consolidation, Checks & Owner School Articles

- Sep 19: Consolidated `docs/seo/README.md`, `docs/seo/BREEDER_SEO_CHECKLIST.md`, `docs/seo/research/`, `docs/seo/history/`; read-only GSC snapshot `SEO-GSC-report-2026-09-19.md`.
- Sep 13: Read-only GSC snapshot `SEO-GSC-report-2026-09-13.md` (15 clicks / 501 impressions / 35 sitemap URLs).
- Sep 9: Consolidated `docs/planning/SEO_PLAN.md`.
- Sep 8 (PR #21): Added two "Bulldog Owner School" local articles (`components/blog/bringing-puppy-home-first-weeks.tsx`, `components/blog/choose-healthy-bulldog-puppy-health-tests.tsx`), converted `high-carb-commercial-dog-food-risks` to local React component, deduplicated Sanity vs local posts in `/blog` and `/sitemap.ts`, enforced `og:type: 'article'`, added `tests/e2e/blog-seo.spec.ts`.

### Aug 10, 2026 — Meta Ads Readiness Pass & `ViewContent` Race Fixes

- Shipped on `dev` (commits `4db7b23` + `d6fdbe0`, CI run `31439224028` green): split `/policies` into `/privacy` + `/terms`; rewrote reservation sequence sitewide (inquiry → video call → kennel approval → signed contract → `$300` deposit → balance per contract); softened unverified marketing/medical claims; demoted Stripe deposit button to secondary `Pay $X deposit` (primary CTAs: `Apply for {name}` / `Schedule a Video Call`); removed `Buy Now — pay full` from UI (backend `paymentType: 'full'` kept intact); removed default marketing opt-in wording from `components/contact-form.tsx`.
- Fixed two `ViewContent` race conditions on cold loads of `/puppies/[slug]`: (1) `trackEvent` in `components/analytics-provider.tsx` now calls `ensureMetaPixelQueue()` before dispatching; (2) exposed `metaReady` from `useAnalytics()` and gated `PuppyViewTracker` on `metaReady` (setting `metaReady(true)` immediately when `metaPixelId` is falsy).
- Confirmed Meta Pixel `traffic permission settings` warning on `localhost` is expected (domain-restricted to `exoticbulldoglegacy.com`) — **do not re-raise or alter Meta Traffic Permissions**.
- Documented CI gotcha: running Playwright against a local production build (`next start`) requires `HCAPTCHA_ALLOW_BYPASS_IN_PROD=true` alongside bypass tokens.
- Flagged owner facts needing confirmation: Telegram handle, `/terms` 12-month health guarantee scope, exact balance-payment method, Dory's `birth_date` (`2026-05-10`) & missing `sire_name`/`dam_name`, and bare `"Health tested"` notes on Sunny/Dory.

### Aug 6, 2026 — Meta Pixel / CAPI Event-Count Mismatch & `reserve_click` Dedup

- Fixed silent CAPI no-op: `lib/analytics/meta-conversions-api.ts` now reads `NEXT_PUBLIC_META_PIXEL_ID || META_PIXEL_ID`, matching `app/layout.tsx`.
- Added `ALLOWED_CUSTOM_EVENTS` (`reserve_click`) in `app/api/analytics/meta/route.ts` and `dispatchMetaEvent(method, name, params)` in `analytics-provider.tsx` for browser/server `event_id` dedup.
- Explicitly noted `Purchase` is declared in `META_STANDARD_EVENTS` but **not fired anywhere** (deliberately deferred from webhook handlers).

### Aug 4, 2026 — Live $1 Stripe Payment QA

- Verified live deposit (`paid` → `reserved`) and full-pay (`paid` → `sold`) via two $1 charges against temporary hidden Supabase records (archived immediately after); confirmed customer + owner (`mosss73@myyahoo.com`) emails in Resend.
- Confirmed Vercel prod runs its own independent live Stripe webhook endpoint (`STRIPE_WEBHOOK_SECRET` + `OWNER_EMAIL`); concurrent local `stripe listen --live` loses the race and triggers a benign duplicate-processing alert email.
- `.env.local` intentionally left on **live** Stripe keys (`sk_live_`/`pk_live_`); `STRIPE_DEPOSIT_AMOUNT_CENTS` reverted to unset (`$300` default) and `RESEND_DELIVERY_MODE` reverted to `"never"`.

### Aug 3, 2026 — Consent Mode v2 Hardening & Payment Reliability (`PLAN_PAYMENT_RELIABILITY_FIXES.md`)

- **Analytics/Consent hardening:** removed `navigator.webdriver` auto-accept from `components/consent-banner.tsx`; added `tests/e2e/helpers/consent.ts#presetConsent()`; added `lib/analytics/safe-url.ts` (allowlist `utm_*`, `gclid`, `dclid`, `fbclid`, `msclkid`) and `lib/analytics/sensitive-params.ts` (PII denylist); hardened `/api/analytics/meta` (same-origin check, length/charset checks, `customData` allowlist); added `components/vercel-analytics.tsx` (`beforeSend` sanitizer) and `components/privacy-settings-button.tsx` (`resetConsent()`).
- **Payment reliability & migrations (PR #13, `2380ec0` → `7810e34`, CI `30867091312`, Vercel prod `dpl_8qK7T2bki7eZjTZ9rzRjnwNUhRcz`):**
  - Applied prod migrations: `20260803000000_add_payment_type_to_reservations.sql` (`reservations.payment_type`), `20260803190000_fix_reservation_status_cancelled_spelling.sql` (`cancelled` double-L constraint), `20260803190100_restrict_create_reservation_transaction_to_service_role.sql` (revoked `PUBLIC`/`anon`/`authenticated` execute on `SECURITY DEFINER` RPC), dropped stale 11-arg overload `20260803184849`, Migration A (`20260803231132` payment-safe pending expiry), Migration B (`20260803231214` durable alert claims), Migration C (`20260804002806_add_webhook_alert_buckets`).
  - Registered Vercel daily cron `/api/cron/expire-reservations` at `0 6 * * *`.
  - Noted Stripe Radar rule challenging charges `>$250` if `Pay Full` is ever re-enabled, plus lower-severity Supabase advisor items (tables with RLS enabled/no policy, mutable `search_path`, `pgcrypto` in `public`, public bucket object listing).
- Connected Codex Supabase MCP (`project_ref=vsjsrbmcxryuodlqscnl`) via OAuth.

### Aug 2, 2026 — SEO Packages 1–3, Analytics Funnel & GSC/GBP Diagnostics

- Shipped SEO packages 1–3 (Vercel prod `dpl_14SFiEpCu9nfjKhoNzE8ZUpoYn7k`, `dpl_7tgABYv8WPhBoPSbFC7sQQRuQmW8`, `dpl_BxEhR3WnQ6jdsEpmHwWWP9Xh4y3T`): stabilized sitemap `lastModified`; added `BlogPosting`/`BreadcrumbList` schemas; replaced deleted `/images/tatiana-author.jpg` with `.webp`; fixed soft-404 on missing puppy slugs; removed unnecessary client boundaries from local articles (`/blog/[slug]` 14.3 kB → 1.57 kB); added `/locations/cullman-al` and `/locations/decatur-al` (`dynamicParams = false`); wired GA4 `client_id`/`session_id` through Stripe metadata to Measurement Protocol `deposit_paid`.

### Jun – Jul 2026 — Catalog, Contact Split, Blog, Crisp Off & Sold Profiles

- Jul 21: Added "Bulldog Owner School" local articles (`ultimate-guide-for-new-bulldog-owners`, `puppy-potty-training-101`), `LOCAL_POST_COMPONENTS` map in `app/(site)/(chrome)/blog/[slug]/page.tsx`; updated live Supabase records (`latte` → `sold`, published `sachi` sold + `sunny` available with Dam Jessica / Sire Ace).
- Jul 10: Split contact phones (`+17724044470` business vs `+17727779442` personal WhatsApp/Telegram via `NEXT_PUBLIC_PERSONAL_PHONE`); marked `cash` sold (`is_archived=false`).
- Jul 6–7: Linked Vercel project `dogs-website` (`prj_o2XKGn57o9GAQ1Yrj7tkaV24wf8i`, team `team_b5KHgghutvTGJGMjKnW0ybMj`); published `dory`, `latte`, `cash`, marked `gravy` sold; verified `$1` Stripe override restore (`STRIPE_DEPOSIT_AMOUNT_CENTS=30000`).
- Jul 2: Added `@vercel/analytics@2.0.1` (`app/layout.tsx`) and local article `/blog/dry-food-vs-raw-diet-bulldogs` (`06f8b39`).
- Jun 18 (`32d6054`): Disabled Crisp chat by default (`NEXT_PUBLIC_CRISP_ENABLED=false`); stopped auto-archiving sold puppies (removed cron + `archive_sold_puppies_after_30_days()`, kept `status='sold'` public as `Unavailable`); removed fake test puppies Duddy/CHARLIE.
- Jun 3–14: Added `RESERVATIONS_DISABLED` server guard and `STRIPE_DEPOSIT_AMOUNT_CENTS`; fixed title brand-suffix duplication across 10 pages, `DEFAULT_ADDRESS.postalCode` (`36117` → `35622`), duplicate `Organization` JSON-LD, and `/reviews/` OG image 404s; added `NEXT_PUBLIC_PROMO_DISABLED` debug logging in `components/home/promo-gate.tsx` (`3baf367`).

### Jan – Apr 2026 — Early Fixes & Performance

- Apr 27: Normalized Montgomery references to Falkville in homepage/global schema descriptions and `/locations` metadata.
- Mar 10: Confirmed no global `noindex`; added `/reviews` to `app/sitemap.ts`.
- Feb 6 (PR #11, `292bb0d`): Added `NEXT_PUBLIC_PROMO_DISABLED`; localized texture (~300ms LCP gain), removed 10 redundant PNGs (3.68MB), TS target ES2017 → ES2019.
- Jan 10 – Feb 1: Fixed critical Stripe webhook early-return bug (`REPORT_STRIPE_WEBHOOKS.md`), admin status refresh, and available-only recommendations.
