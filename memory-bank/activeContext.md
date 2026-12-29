# Active Context (Engineering State)

> **Scope & Two-Way Boundary (updated 2026-12-24):**
>
> - This file tracks **current engineering state, active technical constraints, and verification status** for `PuppyWebsite`.
> - **Business goals, marketing/SEO strategy, task backlog (`EBL-T-*`), approved/rejected decisions (`EBL-D-*`), and priorities** live in the sibling Obsidian vault: `../Exotic-Bulldog-Legacy/AGENTS.md` and `../Exotic-Bulldog-Legacy/Текущий статус (Handoff).md`.
> - **Standalone mode:** if `../Exotic-Bulldog-Legacy/` is unavailable, use this file + `memory-bank/systemPatterns.md` + `AGENTS.md` for engineering context only and confirm business priorities with the user (do not invent priorities or reuse archived goals).
> - **Archived Jan–Oct 2026 engineering log:** [docs/history/archive/active-context-2026-01-to-2026-10.md](../docs/history/archive/active-context-2026-01-to-2026-10.md).

## Current Engineering Snapshot

- **Stack:** Next.js 15.5 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4, Supabase (PostgreSQL + Storage + RLS), Sanity CMS (`/studio`, `/admin/blog`), Stripe + PayPal, Resend + `@react-email`, Vercel BotID, GA4 Advanced Consent Mode v2, Meta Pixel + Server CAPI, Vercel Analytics & Speed Insights.
- **Latest deployed code baselines (from archived log):**
  - Batch 1 `/puppies` availability-first layout (Oct 4, 2026) and Batch 2B `/locations/birmingham-al` restructure (PR #26, `75014e1`, Oct 5, 2026 — `huntsville-al`, `cullman-al`, and `decatur-al` were not modified in PR #26).
  - Admin E2E mutation-safety guards (`tests/e2e/admin.spec.ts`, Oct 5, 2026 — status-mutation test skipped by default unless `E2E_ALLOW_ADMIN_MUTATIONS=true`, `E2E_TEST_PUPPY_SLUG`, and `E2E_TEST_SUPABASE_PROJECT_REF` are explicitly set).
  - Payment reliability migrations & daily expiry cron `/api/cron/expire-reservations` (Aug 3–4, 2026; PR #13 `7810e34`).
  - Consent Mode v2 hardening + Meta Pixel/CAPI `event_id` deduplication including `reserve_click` (`Purchase` intentionally unimplemented in webhooks) + sitewide CTA/legal restructure (Aug 3–10, 2026).
  - Sold puppy profiles remain public and indexable (`status='sold'`, `is_archived=false`, auto-archive removed Jun 18, 2026). Crisp live chat disabled by default (`NEXT_PUBLIC_CRISP_ENABLED=false`).
- **Docs integration update (Dec 24, 2026):** Added two-way Obsidian ↔ PuppyWebsite boundary and safe local verification order (`EBL-D-011`) to `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`; compacted Jan–Oct 2026 history into [docs/history/archive/active-context-2026-01-to-2026-10.md](../docs/history/archive/active-context-2026-01-to-2026-10.md). No application code, `package.json`, `.env`, or production config changed.

## Preserved Recent Report (Nov 9, 2026 — Read-Only)

- **SEO/analytics review — Nov 9, 2026 (read-only):** GSC Oct 11–Nov 7 vs Sep 13–Oct 10:
  56 vs 19 clicks, 998 vs 711 impressions, CTR 5.6% vs 2.7%; latest week 21 vs 11 clicks.
  Homepage contributes 42/56 clicks. Submitted indexing 26/40; excluded Bagel is sold,
  currently available Nippet individually confirmed indexed. No manual/security issues;
  CWV insufficient data. Same-window GA4: 79 active users, 42 google/organic sessions,
  one `form_success` and one `generate_lead` (same flow, test/receipt not verified).
  Audit `ads_conversion_Contact_Us_1` (23 events) before calling it 23 leads; separate
  internal/test traffic. No code/settings/campaign changes. See
  [full report](../SEO-GSC-report-2026-11-09.md). Full verify skipped for docs-only review.
  _(Note: Subsequent Dec 2026 audits and the `ads_conversion_Contact_Us_1` root cause are recorded in Obsidian.)_

## In `dev`, not deployed: waitlist confirmation email (Dec 29, 2026, `EBL-T-011`)

- **`sendCustomerConfirmation`** takes `kind: 'inquiry' | 'waitlist'`; `submitContactInquiry` picks it from `contextPath`. The waitlist copy promises no date and no reserved puppy.
- **Email links:** mail clients recolor links, so button text color is set inline. The phone number is formatted, and the customer button opens `/puppies`.
- **Checks:** links, lint, typecheck, unit tests (917 passed, 12 skipped), build. Playwright E2E and a real send of the new email weren't run.

## Live (PR #39): raw feeding safety note (Dec 29, 2026, `EBL-T-012`)

- **`/blog/dry-food-vs-raw-diet-bulldogs`** has a new "How to Handle Raw Food Safely" section (CDC, FDA). The rest is the owner's text and stays as is.
- **`/blog/high-carb-commercial-dog-food-risks`** is also the owner's text. A rewrite in `b02d714` was undone on Andrii's word, so don't rewrite it again.
- **`components/blog/article-parts.tsx`** holds the shared section and link components for the scam and color guides.
- **Dates:** the articles are dated Dec 29, 2026, the release day.

## Live (PR #39): French Bulldog color guide (Dec 29, 2026, `EBL-T-012`)

- **`/blog/french-bulldog-colors-genetics-buyers-guide`**, linked from the health test guide. It's last in `LOCAL_POSTS` for the same reason as the scam guide.
- **Sources read on Dec 29, 2026:** FBDCA standard, AKC (two pages), Animal Genetics (merle, dilute, cocoa, long hair), Merck, the cocoa study, and the abstract of the merle deafness study. UC Davis blocks automated reading, so it isn't cited.
- **Don't add without the owner's confirmation:** how the kennel pairs merle dogs, its test results, or OFA results.
- **Checks:** types, lint, links, 914 unit tests, build, and 39 safe Playwright tests passed. Form submission, live Stripe, and admin mutations weren't run.
- **Dates:** set to Dec 29, 2026, the release day.

## Live (PR #39): typical prices (Dec 29, 2026)

- `lib/config/prices.ts` is the only source for the ranges on `/puppies#prices` and `/faq`. The Full AKC range already includes the $700 breeding rights fee, so don't add it again.
- **`/locations/cullman-al`** now covers visits, prices, and the waitlist. The URL, title, and H1 are unchanged.
- No `Offer` markup: these are ranges, not a price for a specific puppy.

## Live (PR #39): puppy scam guide (Dec 29, 2026, `EBL-T-012`)

- **`/blog/how-to-avoid-bulldog-puppy-scams-alabama`**, linked from `/puppies` and `/faq`. Claims were checked against BBB, FTC, Alaska Cargo, and Delta on Dec 29, 2026; recheck airline rules before reusing them.
- **Address wording:** the footer and all four `/locations/*` pages now say the street address is shared when a visit is scheduled, not after a deposit (owner rule, Dec 29, 2026).
- **Order matters:** it's last in `LOCAL_POSTS`, so related links on the French vs English guide (observation window until Jan 23) don't change. A unit test covers this.
- **Dates:** set to Dec 29, 2026, the release day.

## Live (PR #39): waitlist page (Dec 29, 2026, `EBL-T-011`)

- **`/waitlist`** (`?breed=french|english` preselects): free request, no dates, no reserved place, no deposit. `joinWaitlist` composes a message ("Waitlist request: French Bulldog") and calls `submitContactInquiry`, so storage, rate limit, bot check, and both emails are the contact form's. No migration. In the DB, `utm.context_path` is `/waitlist`.
- **BotID:** `/waitlist` is in `FORM_PATHS` (`instrumentation-client.ts`). Without it real visitors are treated as bots.
- **Analytics:** `generate_lead` with `location: waitlist_page`, `method: waitlist_form`, `breed`.
- **Header:** the "Find a Puppy" button shows from `xl`; the mobile menu now scrolls (its last link was covered on short screens).
- **`PromoModal`** is still a stub that saves nothing. Keep it disabled.
- **Not verified:** a real submission (no staging DB). BotID can only be checked on Vercel: under local `next start` its script returns 404 and both forms show the generic error; `next dev` works.

## Live (PR #39): owner facts across the site (Dec 29, 2026, `EBL-T-016d`, `EBL-T-016e`)

- **Contacts:** main number `+17727779757` (calls, SMS, WhatsApp); `+17724044470` is `secondaryPhone` (texts only). The WhatsApp link always follows the main number. `NEXT_PUBLIC_PERSONAL_PHONE` and `NEXT_PUBLIC_WHATSAPP` are no longer read.
- **Hours:** 10 AM – 9 PM CT daily, labelled as calls and messages; visits by appointment. The `/contact` hours line is static text, so change it together with `DEFAULT_HOURS`.
- **Copy:** guarantee per contract, delivery by the breeder (no flight nanny), AKC for every puppy, no client portal, no PayPal, no `2019` on `/about`. `/locations/huntsville-al` delivery copy changed too.
- **Vercel:** `NEXT_PUBLIC_CONTACT_PHONE` is `+17727779757` (the env value overrides the code); `NEXT_PUBLIC_CONTACT_HOURS` is not set. CI now has the phone inline. Local `.env.local` still has old values.
- **Open:** `/terms` section 5 no longer promises a replacement or deposit return before pickup; it points to the signed contract. Waiting for the owner's answer.
- **Checks run:** links, lint, typecheck, unit (893 passed, 12 skipped), build, 15 pages at 390 and 1280 px (no overflow, no old facts), safe Playwright set (36 passed, 1 skipped, 2 workers). With default workers, `reservation.spec.ts` deposit test failed twice: the click on the puppy card did not navigate. Old code with 2 workers also passes; cause of the flake not established.
- **Playwright trap:** `reuseExistingServer` reuses anything on port 3000, including another project's dev server. Check the port first.
- **Not run (no staging DB):** contact DB-persistence E2E, admin mutation E2E, real Stripe E2E.

## Live (PR #37 & PR #38): French vs. English Bulldog blog enhancement + real photo cover (Dec 26, 2026)

- **`/blog/french-bulldog-vs-english-bulldog` (`lib/blog/local-posts.ts`, `components/blog/french-bulldog-vs-english-bulldog.tsx`):** updated `seoTitle` (mentions `Weight, Drool, Energy & Quiz`), `seoDescription`, and `updatedAt`; expanded comparison table to 9 concrete rows (weight, lifespan, energy, drooling, snoring/breathing, shedding/wrinkles, alone time, communication, home fit); added "What Owners Who Have Lived With Both Say" (linking to `/locations/huntsville-al`), visible 4-question FAQ, and matching `FAQPage` JSON-LD (`getFaqSchema`). URL, H1, and `<BulldogPersonalityQuiz />` are unchanged.
- **Cover image (PR #38):** replaced the 2.4 MB AI-generated PNG cover (`french-bulldog-vs-english-bulldog.png`) with an authentic `1200x800` side-by-side collage of real kennel dogs (`french-bulldog-vs-english-bulldog.jpg` `126 KB` + `.webp` `85 KB` + `.avif` `90 KB`) and updated `imageAlt`.
- **Checks run:** `check:links`, `lint` (`--max-warnings=0`), `prettier --check`, `typecheck`, `test` (893 passed, 12 skipped), `build` (43/43 pages), visual check on production build at `390x844` and `1440x900` (`overflowX: 0`, 0 React/hydration errors).
- **Not run (no staging DB / not needed for static blog copy):** Playwright suite, contact DB-persistence E2E, admin mutation E2E, real Stripe/PayPal E2E.

## Live (PR #36): analytics hardening, contact copy, meta descriptions (Dec 25, 2026, `EBL-T-016g`, part of `EBL-T-016d`)

- **Analytics:** both items of `docs/planning/ANALYTICS_BACKLOG.md` are done. The Meta route re-sanitizes `sourceUrl` and forces it onto the site origin; the PII filter matches key fragments and drops unknown nested values. See `systemPatterns.md` before adding an event param.
- **`/contact`:** the "Priority Waitlist" promise is replaced with "Talk Directly With the Breeder". The response-time lines are unchanged.
- **`/puppies/[slug]`:** the meta description is cut to 160 characters (`truncateMetaDescription()`); Open Graph, Twitter, JSON-LD, and visible text keep the full description. All 18 puppy pages checked on a local build: 102–159 characters.
- **Speed of `/reviews` and `/contact`:** no code change needed. Lighthouse mobile on a local production build, two runs each: `/reviews` 95, `/contact` 97. First Load JS is 126 and 131 kB, of which 117 kB is shared. Review photos use `next/image`, `sizes`, and lazy loading; Supabase photos are served as is, 128 KB at most. PageSpeed on production was not measured.

**Checks run:** `check:links`, `lint`, `typecheck`, `test` (893 passed, 12 skipped), `build`, visual check of `/contact` and `/reviews` at 1440 and 390 px, safe Playwright subset (35 passed, 1 skipped, 1 failed: the mocked deposit test; it then passed 4 of 4 repeats). In the failed run the click on the puppy card did not navigate within 15 s while the cold dev server was compiling routes. The test was not changed.
**Not run (no staging DB):** contact DB-persistence E2E, admin mutation E2E, real Stripe/PayPal E2E.

## Live (PR #35): inquiry source and menu contrast (Dec 25, 2026)

- The contact form saves how the visitor arrived to `inquiries.utm`; the owner email shows it as "Came from". Privacy text updated. No schema change. A full page reload in the middle of a visit resets the source.
- Header and mobile menu links stay light in the light theme (`!` over the global `a { color: inherit }`).

**Checks run:** `check:links`, `lint`, `typecheck`, `test` (872 passed, 12 skipped), `build`, safe Playwright subset (35 passed, 1 skipped, 1 failed: the mocked deposit test on the first dev-server run; it then passed 3 of 3 repeats, cause not confirmed).
**Not run:** saving a real inquiry with its source and receiving the owner email (writes to the production DB); admin mutation and real Stripe/PayPal E2E.

## Live (PR #35): puppy card weight and PayPal mentions (Dec 25, 2026)

- The puppy page printed a hardcoded "Est. Adult: 50 lbs" for every puppy with a weight. It now shows only the current weight in pounds; the adult estimate stays in the description.
- The disabled PayPal block is gone from the deposit card, and public copy (home, FAQ, policies) names Stripe only. PayPal routes, webhooks, `components/paypal-button.tsx`, and the privacy page text are unchanged.

**Checks run:** `check:links`, `lint`, `typecheck`, `test` (872 passed, 12 skipped), `build`.
**Not run:** Playwright and a visual check of the page.

## Live (PR #35): small Huntsville page update (Dec 25, 2026, `EBL-T-011` part 1)

- `/locations/huntsville-al`: new meta description and opening paragraph, `driveTimeMinutes: 45`, and "about 40 miles" instead of "driving time varies". URL, title, H1, FAQ questions, and layout are unchanged.
- After release, leave the page alone for 28 full days, then compare with the Dec 21 GSC baseline (28 days: 1 click, 169 impressions, position 11.87).

**Checks run:** `check:links`, `lint`, `typecheck`, `test` (872 passed, 12 skipped), `build`, and a visual check at 1440 and 390 px.
**Not run:** the Playwright suite.

## Release Dec 24, 2026 (`EBL-T-016a/b/f/h`)

Deployed in PR #31 and verified live (40/40 sitemap pages, no address leaks, no React #418). CI now installs only Chromium, runs on ubuntu-24.04, and `npm run build` no longer optimizes images. Follow-up: the contact form and the Stripe failed-payment webhook now wait for their emails; the missing parent photo placeholder was added.

- **`EBL-T-016a`:** the public location is a constant (Falkville, AL 35622) in `lib/config/business.ts`. JSON-LD has no `streetAddress`/`geo`; map and directions target the town. `NEXT_PUBLIC_CONTACT_ADDRESS/LATITUDE/LONGITUDE` are retired.
- **`EBL-T-016b` (code part):** Stripe `statement_descriptor` is `EXOTIC BULLDOG LEGACY`; PromoGate debug logs removed. Production has `NEXT_PUBLIC_PROMO_DISABLED=true` (observed live). `defaultSubscribe` is still a stub, so keep the promo disabled.
- **`EBL-T-016f`:** React #418 on `/` came from review dates formatted in the viewer's time zone; now UTC. JSON-LD uses `/images/brand/logo.webp`, the favicon is the header paw instead of the framework default, absolute images, and Facebook + GBP in `sameAs`. `aggregateRating` removed from `/reviews`. `public/llms.txt` is a standalone kennel summary; `docs:sync-llms` is gone.
- **`EBL-T-016h`:** `lib/emails/review-notification.ts` emails `OWNER_EMAIL` about each pending review and never fails the submission.

**Checks run:** `check:links`, `lint`, `typecheck`, `test` (850 passed, 12 skipped), `build`, safe Playwright subset (32 passed, 1 skipped), local HTML scan, and hydration check in UTC and America/Chicago.
**Not run (no staging DB):** contact DB-persistence E2E, admin mutation E2E, real Stripe/PayPal E2E, real review email delivery.

**Open question:** Stripe docs say `statement_descriptor` returns an error for card charges and to use `statement_descriptor_suffix`. Two live $1 charges succeeded with this field in Aug 2026, so the parameter was kept. Check the account descriptor in the Stripe Dashboard.

## Form Friction Fix, Dec 25, 2026 (`EBL-T-016b`, `EBL-T-016h`) — live (PR #33)

- **Bug:** after any validation error the contact form could not be resubmitted. React resets the form after an action, which emptied the hidden field that the hCaptcha widget injects under the same name as ours; the server read the empty one and answered "Complete the captcha". The review form had the same code.
- **Fix:** hCaptcha replaced by Vercel BotID on `/contact` and `/reviews`; the 20-character minimum for inquiries is gone; the contact bar is hidden on phones on `/contact`; sideways page overflow on phones is clipped.
- **Request failures:** `lib/security/form-fetch-guard.ts` times out stuck form posts and clears a failed BotID script so a retry works.
- **Checks run:** `check:links`, `lint`, `typecheck`, `test` (854 passed, 12 skipped), `build`, safe Playwright subset (32 passed, 1 skipped), and a blocked-network retry at 384 px. **Not run:** real BotID verdicts, contact DB-persistence E2E, admin mutation E2E, real Stripe/PayPal E2E.
- **Testing trap:** if you start `next start` yourself, pass `PLAYWRIGHT_MOCK_RESERVATION=true` to the server too. Playwright reuses a running server, and without the flag the reservation test opened one live Stripe Checkout session (unpaid, no DB write, expires in 24 h).
- **Live check, Dec 25:** a real submission from a phone succeeded and the customer confirmation arrived. Owner email delivery is still to be confirmed. After that the `*HCAPTCHA*` variables in Vercel and GitHub secrets can be removed (keep them until then for rollback).

## E2E Isolated from Live Analytics, Dec 25, 2026 — live (PR #35)

- Local Playwright runs were counted in the production GA4 property. Specs now import `test` from `tests/e2e/fixtures.ts`, which answers GA4/Meta delivery requests locally; the Playwright-started server also gets a fake GA ID and empty analytics secrets. No application code changed.
- **Open question (`EBL-V-05`):** for first-time visitors `session_start` is sent before consent and not repeated after Accept. Campaigns were missing in GA4 Realtime; check the standard report before changing code.
- **Checks run:** `check:links`, `lint`, `typecheck`, `test`, safe Playwright subset. **Not run:** `build` (no app code changed), contact DB-persistence E2E, admin mutation E2E, real Stripe/PayPal E2E.

## Reviews Moved to Google, Dec 25, 2026

- **Removed:** the public review form, its server actions, upload, owner email, and the sample reviews that were shown whenever the database failed.
- **Added:** Google review links on `/reviews`, `lib/reviews/curated-reviews.ts` for reviews added in code, and a working **Add review** in `/admin/reviews` (the old button only changed the screen).
- **Content:** 11 Google reviews supplied by the owner were added in code; the two rating-only ones were skipped.
- **Security fix:** admin review actions did not check the admin session; now they all do.
- **Fixed:** review cards always showed five stars regardless of the rating.
- **Checks run:** `check:links`, `lint`, `typecheck`, `test` (851 passed, 12 skipped), `build`, safe Playwright subset (32 passed, 1 skipped), page review at 384 and 1280 px. **Not run:** saving a review in the live admin, contact DB-persistence E2E, admin mutation E2E, real Stripe/PayPal E2E.
- Details: [docs/features/review-photos.md](../docs/features/review-photos.md).

## Active Engineering Constraints & Known Technical Risks in Code

- **Single shared Supabase project (no staging DB):** Local `.env.local` and production both point to `exotic-bulldog` (`vsjsrbmcxryuodlqscnl`). Any DB write locally immediately affects production. Follow the **Safe Local Verification Order** in [AGENTS.md](../AGENTS.md) — never run unfiltered `npm run verify` / `npm run e2e` locally; submitting a form on localhost also writes to production.
- **Live Stripe keys locally + independent prod webhook:** `.env.local` holds live Stripe keys (`sk_live_`/`pk_live_`), while Vercel Production runs its own live webhook endpoint (`OWNER_EMAIL=mosss73@myyahoo.com`). Never trigger live charges for verification.
- **Uncommitted Nov 9 docs in working tree:** `docs/seo/README.md` and `SEO-GSC-report-2026-11-09.md` (alongside this file) remain uncommitted from Nov 9, 2026 — preserve until explicitly committed or reconciled by owner.
- **PayPal / UI state:** `reserve-button.tsx` renders a disabled PayPal placeholder when `PAYPAL_CLIENT_ID` is set; `/puppies` vs `/terms` delivery wording differs; `Meta Purchase` CAPI event remains unimplemented; full-pay Stripe charges `>$250` trigger Stripe Radar if re-enabled.

## Verification & Testing Notes

- Always follow [AGENTS.md](../AGENTS.md) (`check:links`, `lint`, `typecheck`, `test`, `build`, and read-only/mocked Playwright E2E with `PLAYWRIGHT_MOCK_RESERVATION=true`).
- Explicitly note unrun staging-only checks in every PR/report: contact DB-persistence E2E, admin mutation E2E, and real Stripe/PayPal gateway E2E.
