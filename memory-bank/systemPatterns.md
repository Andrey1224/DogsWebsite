# System Patterns

## Architecture

- **Framework**: Next.js 15 (App Router), React 19, TypeScript (Strict).
- **Styling**: Tailwind CSS v4.
- **Database**: Supabase (PostgreSQL) with Row Level Security (RLS).
- **Payments**: Dual-provider (Stripe + PayPal).
  - **Pattern**: Atomic reservations via `create_reservation_transaction` RPC.
  - **Idempotency**: `webhook_events` table + application-level checks.
  - **Kill switch**: Public reservation UX uses `NEXT_PUBLIC_RESERVATIONS_DISABLED`; server payment entrypoints also call the `RESERVATIONS_DISABLED`/public env guard before creating checkout sessions, PayPal orders, or captures.
  - **Stripe deposit amount**: Stripe Checkout reads server-only `STRIPE_DEPOSIT_AMOUNT_CENTS` with a default of `30000`; do not expose this as `NEXT_PUBLIC`.
- **State**: URL-driven state for lists; Server Actions for mutations.
- **Single shared Supabase project**: there is no separate staging/dev database. Local dev
  (`.env.local`, `npm run dev`) and the deployed production site read/write the **same** Supabase
  project (`exotic-bulldog`, ref `vsjsrbmcxryuodlqscnl`) — confirmed Aug 4, 2026 by cross-checking
  a puppy inserted locally against the live public site. Any record created (or deleted) locally
  is immediately real on the live site. Test data must use an obviously-labeled record and be
  archived (`is_archived = true`) immediately, since `is_archived` is the only visibility switch
  and it fully blocks both the public grid and the slug page (no "hidden but directly reachable"
  state exists).
- **Production already runs live Stripe independently of `.env.local`**: the Vercel deployment has
  its own live-mode `STRIPE_SECRET_KEY`/webhook endpoint/`STRIPE_WEBHOOK_SECRET`/`OWNER_EMAIL`
  (confirmed Aug 4, 2026 — production's own webhook handler processes real events and emails the
  real owner regardless of what `.env.local` is set to). If a live Stripe event is triggered while
  a local `stripe listen --live` session is also forwarding the same account's events, production
  wins the create-reservation race; the local side sees "Puppy is no longer available for
  reservation" and fires a money-safety alert email that looks alarming but reflects duplicate
  processing, not a real failure. Verify against the DB / Resend dashboard, not the local log,
  when this happens.

## Conventions

- **Components**: `PascalCase`. Prefer Server Components. Client components only for interactivity.
- **Hooks**: `useCamelCase`.
- **Tests**: Vitest for unit/integration, Playwright for E2E.
- **Docs**:
  - History in `docs/history/`.
  - Architecture decisions in `docs/archive/` or specific feature docs.
  - Context map in `docs/llms.txt`. `public/llms.txt` is a separate public file.
- **Puppy Recommendations**: Always filter by `status === 'available'` before applying breed/litter matching.
- **Sold Puppy Visibility**: `status === 'sold'` remains public and is labeled `Unavailable`.
  Use `is_archived` only for intentional manual hiding; never auto-archive sold puppies.
- **Optional Third-Party Chat**: Load Crisp only when `NEXT_PUBLIC_CRISP_ENABLED=true` and a
  Website ID exists. Disabled integrations must not render preconnects, loaders, or dead CTAs.
- **Vercel Web Analytics**: Include `<Analytics />` from `@vercel/analytics/next` once in the root
  `app/layout.tsx`. Keep it separate from the existing consent-managed GA4/Meta Pixel
  `AnalyticsProvider`.
- **Consent-managed marketing analytics (Advanced Consent Mode v2)**: GA4 uses Advanced Consent
  Mode v2. A `beforeInteractive` inline script in `app/layout.tsx` sets up `dataLayer`, `gtag`,
  and `gtag('consent', 'default', ...)` synchronously — reading `localStorage('exoticbulldoglegacy-consent')`
  so returning users start with their stored preference, new/unknown users start with `denied`.
  gtag.js loads unconditionally via `afterInteractive` when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set.
  GA4 config uses `send_page_view: false`; `GaPageViewTracker` sends exactly one `page_view` per
  navigation. trackEvent sends GA4 events in cookieless mode (allowlisted params only) at
  `unknown`/`denied`; Meta events are only dispatched when consent is `granted`.
  Meta Pixel (`NEXT_PUBLIC_META_PIXEL_ID`) script and Meta CAPI (`/api/analytics/meta`) remain
  fully blocked until consent is `granted`. Map shared commerce/lead actions to GA4 recommended
  events and Meta standard events in the central provider.
  - **Consent is user-driven only**: `components/consent-banner.tsx` must never grant consent
    automatically for any browser signal (including `navigator.webdriver`) — Playwright tests
    that don't test consent must preset it via `tests/e2e/helpers/consent.ts#presetConsent()`
    (or `context.addInitScript`) instead of relying on production auto-accept behavior.
  - **E2E never reports to live analytics**: Playwright specs import `test` from
    `tests/e2e/fixtures.ts`, not from `@playwright/test`. The fixture answers GA4/Meta delivery
    requests locally, because local runs use the production IDs from `.env.local`.
  - **Inquiry source** (`lib/attribution/visit-source.ts`): the landing UTM labels, referrer host and
    click-ID name are captured once per full page load in `instrumentation-client.ts`, kept in memory
    only (no cookie or storage), and saved to `inquiries.utm` when the form is submitted. Never store
    click-ID values. A bad source value must never block an inquiry. New profile campaigns need a
    label in `CAMPAIGN_LABELS`.
  - **URL sanitization**: every analytics integration (GA4, Meta, Vercel Analytics) must route
    URL-shaped values through `lib/analytics/safe-url.ts` (`getSafeUrlParts()` /
    `sanitizeUrlValue()`) — an allowlist of `utm_*`/`gclid`/`dclid`/`fbclid`/`msclkid` query
    params; everything else, including anything on `lib/analytics/sensitive-params.ts`'s
    denylist, is dropped by default. Parse failures fall back to origin+pathname only, never
    the raw input.
  - **PII never leaves the browser, even after Accept**: `lib/analytics/sensitive-params.ts`'s
    `stripSensitiveEventParams()` denylist (`email`/`phone`/`name`/`address`/`message`/`token`/
    `session_id`/`customer_id`/`order_id`/etc.) is applied to GA4 `trackEvent` params in
    granted mode and to Meta's `trackCustom` fallback — consent controls **whether** analytics
    run, not **what** gets sent once it does. Fragments match anywhere in the key
    (`customer_email`, `contactPhone`), and nested values are dropped except GA4 `items` and Meta
    `content_ids`. A new event param whose key contains a fragment such as `name` or `code` is
    dropped silently unless added to `SAFE_KEYS`.
  - **Meta CAPI `sourceUrl`** is sanitized again on the server and must be on the
    `NEXT_PUBLIC_SITE_URL` origin; anything else is replaced with that origin.
  - **Vercel Analytics `beforeSend`**: must be defined inside a client component
    (`components/vercel-analytics.tsx`) — a function prop can't cross the Server → Client
    Component boundary from `app/layout.tsx`.
  - **Changing consent later**: use `AnalyticsProvider`'s `resetConsent()` (wired to the
    footer's "Privacy settings" button), not a raw `denyConsent()` — it also revokes Meta and
    clears the stored consent so the banner reopens.
  - **Meta Pixel ID env var fallback must match on both sides**: the browser Pixel
    (`app/layout.tsx`) and server CAPI (`lib/analytics/meta-conversions-api.ts`) each resolve the
    Pixel ID independently — `NEXT_PUBLIC_META_PIXEL_ID || META_PIXEL_ID` on both. If a future
    change adds a new fallback var to one side without the other, CAPI silently returns `false`
    (no error, no log visible to the browser) while the Pixel keeps firing — exactly the
    Browser/Server event-count mismatch Meta's diagnostics flagged and that was fixed Aug 6, 2026.
    Keep both resolutions textually identical.
  - **Adding a new dedup-eligible custom Meta event**: a `trackCustom` event (one with no
    standard-event mapping in `lib/analytics/meta-events.ts`) needs three coordinated additions to
    participate in Pixel/CAPI dedup, not just one: the event name in
    `ALLOWED_CUSTOM_EVENTS` (`app/api/analytics/meta/route.ts`), in
    `DEDUPED_CUSTOM_EVENTS` (`components/analytics-provider.tsx`), and nowhere else — leaving any
    one of the three out means the event fires from only one side (Browser or Server), never both.
- **Paid conversion attribution**: Capture GA4 client/session IDs in the browser when checkout
  begins, validate them before adding them to Stripe metadata, and forward them to GA4 Measurement
  Protocol when the payment webhook emits `deposit_paid`.
- **React Forms**: When using `defaultValue` with dynamic data, add `key` prop that includes the data to force re-mount on updates (e.g., `key={`${id}-${value}`}`).
- **Puppy detail CTA hierarchy**: The primary CTAs are "Apply for {name}" / "Schedule a Video
  Call" (`app/(site)/(chrome)/puppies/[slug]/reserve-button.tsx` → `/contact?puppy=slug`, via the
  existing `context` prop on `ContactForm`). The Stripe deposit button is a secondary, clearly
  labeled step ("final step after approval") with the accessible name `Pay $X deposit` — do not
  restore "Reserve …"-style wording or promote it back above the Apply/Schedule CTAs without a
  product decision, since the reservation flow (site copy in `/terms` and the homepage FAQ)
  describes deposit as something that happens only after a human-approved application.
- **E2E locators tied to button/link text**: `tests/e2e/*.spec.ts` frequently locate controls by
  accessible name (`getByRole('button', { name: /regex/i })`). Any copy change to a CTA's visible
  text must be grepped against `tests/e2e/` before merging — CI will time out (not fail fast) if a
  locator's regex no longer matches, since Playwright waits the full timeout before erroring. This
  bit the Aug 10, 2026 CTA restructuring (`tests/e2e/reservation.spec.ts` still matched the old
  "Reserve …" name).
- **Public form protection**: forms use Vercel BotID (no visible captcha). A server action behind a
  public form calls `isLikelyBot()` (`lib/security/bot-check.ts`) before writing, and the page path
  must be listed in `instrumentation-client.ts` — a missing path makes every visitor look like a bot.
  The check fails open, and a "bot" verdict must show the phone number. Wrap the action with
  `withSubmitFallback()` on the client so a failed request shows a message.
- **Mobile overflow**: `<main>` in the chrome layout uses `overflow-x-clip` because decorative blur
  shapes otherwise widen the page on phones and push the fixed contact bar off screen.

## SEO Conventions

- **Page titles**: Use `buildMetadata({ title: 'Page Name' })` — do NOT include "Exotic Bulldog Legacy" in the title string. The root layout template `%s | Exotic Bulldog Legacy` appends it automatically.
- **Structured data (JSON-LD)**: `Organization` and `LocalBusiness` schemas are injected globally in `app/layout.tsx`. Do NOT add `getOrganizationSchema()` or `getLocalBusinessSchema()` in individual pages — it creates duplicate `<script>` tags.
- **FAQPage schema**: Any page with a visible FAQ section should inject `getFaqSchema(items)` via `<JsonLd>` (see `faq/page.tsx` and `app/(site)/(chrome)/page.tsx` as examples).
- **Image paths**: All local public images are under `public/images/…`. URL paths must be `/images/…` (e.g., `/images/reviews/sarah-charlie.webp`). There is no `/public/reviews/` directory.
- **Default OG image**: `lib/seo/metadata.ts` → `DEFAULT_IMAGE = '/images/home/hero/puppy-play.webp'`. Override per-page via the `image` option in `buildMetadata`.
- **Business profile fallback**: `lib/config/business.ts` `DEFAULT_ADDRESS` uses `postalCode: '35622'` (Falkville, AL). Do not use Montgomery (36117).
- **Address privacy**: the public location is a constant, never an env var. Do not add a street address, coordinates, `streetAddress`, or `geo` anywhere in the site, docs, or tests (`docs/adr-address-privacy.md`).
- **Reviews**: real customer reviews only, never sample data as a fallback. Add them in `lib/reviews/curated-reviews.ts` or `/admin/reviews`; the site has no public review form.
- **Admin server actions**: every action must call `getAdminSession()` itself. The middleware only guards page URLs.
- **Emails in server actions and webhooks**: await delivery (`Promise.allSettled`) before returning. Fire-and-forget promises can be dropped when the serverless function freezes. A delivery failure must not fail the request.
- **Dates in client components**: format date-only values with `timeZone: 'UTC'`. Using the viewer's zone shifts the day and causes hydration error #418.

## Anti-Patterns

- **Do NOT**: Use `any` type.
- **Do NOT**: Commit secrets to `.env`.
- **Do NOT**: Skip `npm run verify` before push.
- **Do NOT**: Duplicate business logic in API routes; use `lib/` services.
- **Do NOT**: Include brand name in page-level title strings — the layout template handles it.
- **Do NOT**: Add Organization/LocalBusiness JSON-LD to individual pages — already in root layout.
- **Do NOT**: Assume a `useAnalytics().trackEvent(...)` call fired from a _child_ component's own
  mount effect (e.g. a `*ViewTracker`) will see `window.fbq` already initialized, even when
  `consent === 'granted'`. React fires effects child-before-parent, and `AnalyticsProvider`
  bootstraps `window.fbq` in its _own_ effect — a child effect firing on the same render where
  consent resolves to `'granted'` runs first. `trackEvent`'s Meta branch calls
  `ensureMetaPixelQueue()` itself before dispatching specifically to close this gap; don't remove
  that call or assume it's redundant with the provider's bootstrap effect.
