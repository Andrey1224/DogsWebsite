# Repository Guidelines

## Project Management vs. Engineering Boundary (Two-Way Link)

This repository (`PuppyWebsite`) is the **website codebase** for **Exotic Bulldog Legacy**. When opened inside the parent workspace, project management lives in the sibling Obsidian vault at `../Exotic-Bulldog-Legacy/`:

- **Obsidian (`../Exotic-Bulldog-Legacy/AGENTS.md` and `../Exotic-Bulldog-Legacy/Текущий статус (Handoff).md`)** is the Single Source of Truth for **business goals, marketing/SEO strategy, task backlog (`EBL-T-*`), approved/rejected decisions (`EBL-D-*`), priorities, and KPIs**.
- **PuppyWebsite (`AGENTS.md`, `memory-bank/`, `docs/llms.txt`)** is the Single Source of Truth for **engineering rules, architecture, implementation patterns, and testing**.
- **Actual code state** is determined by reading the codebase itself (not by stale notes).
- **Actual production state** (live HTML/JSON-LD, Vercel env vars, Stripe/Supabase/GBP/GA4 dashboards) requires separate live verification.
- **Standalone mode (if `PuppyWebsite` is opened without `../Exotic-Bulldog-Legacy/`):** all engineering documentation in this repo remains fully operational, but agents must **never invent business or marketing priorities** or act on archived goals — ask the owner/user to confirm priorities and scope.

## Agent Instructions

Read first (in order):

1. If `../Exotic-Bulldog-Legacy/` exists: follow `QUICK START` in `../Exotic-Bulldog-Legacy/AGENTS.md` (`AGENTS.md` → `Текущий статус (Handoff).md` → selected task card by ID in `Открытые задачи.md`) for business scope and constraints (`EBL-D-*`).
2. `docs/llms.txt`
3. `memory-bank/activeContext.md`
4. `memory-bank/systemPatterns.md`
5. `docs/history/README.md` (only when historical context is needed)

## Definition of Done & Safe Verification (`EBL-D-011`)

> **Critical environment constraint:** Local development and production share a **single live Supabase project (`exotic-bulldog`) with no staging database**, and local `.env.local` may contain **live Stripe keys**. Never run mutating E2E tests or trigger real payment charges against production data.

### What `npm run verify` actually runs (`package.json`)

`npm run verify` executes:
`npm run check:links && npm run lint && npm run typecheck && npm run test && npm run e2e`

Running unfiltered `npm run verify` / `npm run e2e` locally is **unsafe against the shared production DB** because `playwright.config.ts` sets a default `NEXT_PUBLIC_HCAPTCHA_BYPASS_TOKEN`, causing `tests/e2e/contact.spec.ts` (`submits contact inquiry with captcha bypass`) to write a real row into the shared production `inquiries` table.

### Required Safe Local Verification Order (Zero Prod Mutations / Zero Live Payments)

Run all applicable quality gates in order without weakening standards:

1. `npm run check:links` — verify markdown links _(`public/llms.txt` is a separate public kennel summary; never overwrite it with `docs/llms.txt`)_
2. `npm run lint` — ESLint (`--max-warnings=0`)
3. `npm run typecheck` — TypeScript `strict` (`tsc --noEmit`)
4. `npm run test` — full Vitest unit, component, and a11y suite (with coverage thresholds)
5. `npm run build` — production Next.js compilation (run `npm run optimize-images` and commit the result only when adding images to `public/`)
6. **Safe read-only & mocked Playwright E2E** (no prod DB writes, no live Stripe/PayPal calls):
   ```bash
   PLAYWRIGHT_MOCK_RESERVATION=true npx playwright test \
     tests/e2e/smoke.spec.ts \
     tests/e2e/blog-seo.spec.ts \
     tests/e2e/contact-links.spec.ts \
     tests/e2e/analytics.spec.ts \
     tests/e2e/analytics-consent.spec.ts \
     tests/e2e/reservation.spec.ts
   ```
   _(When testing against a local production build `next start`, also pass `HCAPTCHA_ALLOW_BYPASS_IN_PROD=true` if needed; keep `E2E_ALLOW_ADMIN_MUTATIONS` unset.)_

### Checks That Require an Isolated Staging/Test Environment (Explicitly Unrun Locally)

Always state explicitly in your report/PR that the following checks were **not run** due to the lack of a staging DB / test-mode contour:

- **Contact form DB-persistence E2E** (`tests/e2e/contact.spec.ts` inquiry submission test) — writes to shared production `inquiries`; skipped everywhere, CI included, unless `E2E_ALLOW_CONTACT_SUBMISSION=true`.
- **Admin puppy-status mutation E2E** (`tests/e2e/admin.spec.ts` with `E2E_ALLOW_ADMIN_MUTATIONS=true`) — requires a dedicated test Supabase project (`E2E_TEST_SUPABASE_PROJECT_REF`) and fixture puppy (`E2E_TEST_PUPPY_SLUG`).
- **Live/gateway Stripe & PayPal checkout/webhook E2E** — requires test-mode keys and an isolated staging database (never trigger live charges for verification).

### Documentation Updates Before Finishing a Task

- Update `memory-bank/activeContext.md` (engineering state, verification run, explicitly skipped staging-only checks).
- Update `memory-bank/progress.md` if a milestone moved and `memory-bank/systemPatterns.md` if a new engineering rule emerged.
- If `../Exotic-Bulldog-Legacy/` exists, execute `END OF SESSION` in `../Exotic-Bulldog-Legacy/AGENTS.md`.

## Project Structure & Module Organization

- Next.js app router lives in `app/` (routes, server actions, metadata); shared styling in `app/globals.css`.
- Reusable UI in `components/`; domain/service logic and helpers in `lib/` and `types/`; middleware at root `middleware.ts`.
- Data layer artifacts in `supabase/` (migrations/seeds); scripts for tooling in `scripts/` (image optimization, deployment validation).
- Tests live in `tests/` (a11y, e2e, fixtures, setup) and co-located `*.test.ts(x)` files (e.g., `app/page.test.tsx`); Playwright config in `playwright.config.ts`, Vitest setup in `vitest.setup.ts`.
- Assets under `public/`; coverage and Playwright artifacts in `coverage/` and `test-results/`.
- `new-ui/` contains legacy JSX prototypes kept for reference—avoid wiring them into the Next.js runtime without review.

## Build, Test, and Development Commands

- `npm run dev` — start Next.js on :3000; requires `.env.local` from `.env.example`.
- `npm run build` — optimize images then compile for production; run before deploying.
- `npm run lint`, `npm run typecheck`, `npm run format:fix` — ESLint (no warnings), TS `strict`, and Prettier autofix.
- `npm run test` / `npm run test:watch` — Vitest unit/component suites (jsdom).
- `PLAYWRIGHT_MOCK_RESERVATION=true npx playwright test ...` — safe read-only + mocked checkout E2E subset (see Definition of Done above; never run unfiltered `npm run e2e` or clear mock vars against the shared prod DB/live Stripe keys).
- `npm run check:links` — verify markdown links in docs and Memory Bank.
- `npm run verify` — full CI script (includes unfiltered `e2e`; use only in isolated CI/test environments, not locally against shared prod DB).
- `npm run validate-deployment` — checks env + runtime readiness; `npm run supabase:types` regenerates typed clients after schema changes.

## Coding Style & Naming Conventions

- TypeScript-first; prefer server components unless client-side state/effects are needed.
- Prettier: 2-space indent, semicolons, single quotes, 100-col width; run `npm run format:fix` before pushing.
- Components/hooks in PascalCase/camelCase; files match default exports (`components/PuppyCard.tsx`), tests follow `*.test.tsx`/`*.spec.ts`.
- Use `lib/` for pure logic and `components/` for rendering; keep API routes slim and delegate to services.

## Testing Guidelines

- Vitest coverage thresholds enforced (global lines ≥40%, functions ≥70%; higher for `lib/reservations`, `lib/analytics`, `lib/inquiries`); ensure new code meets targets.
- Place shared fixtures under `tests/fixtures` and helpers under `tests/helpers`; prefer factories over hand-built objects.
- Keep Playwright specs in `tests/e2e`; separate read-only/mocked specs from specs that write to Supabase or hit payment gateways.
- Add accessibility checks (jest-axe/axe-core) when touching forms or interactive components.

## Commit & Pull Request Guidelines

- Follow the existing pattern of concise Conventional-style subjects (`feat: …`, `fix: …`, `chore: …`); one concern per commit.
- PRs: include a short summary, linked issue/task ID (`EBL-T-*`), screenshots for UI changes, explicit list of checks run vs staging-only checks skipped, and note any env/secret additions; request review for changes touching payments/Supabase.
- Never commit secrets; keep `.env.local` local and refresh keys before recording videos or screenshots.

## Memory Bank & Context

We use a **Memory Bank** to persist engineering context across sessions:

- **Location**: `memory-bank/`
- **Files**:
  - `activeContext.md`: Compact current engineering state, known technical risks, and verification status. **Keep compact; archive old logs to `docs/history/archive/`.**
  - `progress.md`: Completed milestones and overall engineering status.
  - `systemPatterns.md`: Architectural decisions and standards.

## Documentation Entrypoints

- **`docs/llms.txt`**: Master index of engineering documentation.
- **`docs/history/CHANGELOG.md`**: Significant features and fixes.
- **`../Exotic-Bulldog-Legacy/AGENTS.md`** _(when present)_: Master index of business strategy, tasks, decisions, and metrics.
