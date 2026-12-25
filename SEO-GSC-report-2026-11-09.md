# SEO / Google Search Console report — November 9, 2026

**Status:** Completed read-only browser review of `https://exoticbulldoglegacy.com/`, plus its GA4
property 514270337 (account 375999157, stream 13042529632). The stream name and URL were checked
in Admin. No code, campaign, consent, account permission or sitemap setting was changed; no
indexing request, form submission or payment was made.

## Result

Organic search is growing from a small base. Both recent-month and latest-week clicks,
impressions and CTR increased. Most additional clicks come from the homepage. This is positive
search traction, not proof of more sales. Conversion instrumentation and actual available-puppy
coverage matter more than a blanket attempt to index every old sold listing.

## Comparable periods

GSC Web, all devices/countries, recent October 11–November 7 versus September 13–October 10, 2026.
Latest full week November 1–7 versus October 25–31. Performance updated about four hours before
review. GA4 was explicitly changed to Custom October 11–November 7, without a previous-period
comparison; GA4 trend claims are therefore not made. Report date follows the user's November 9
client date; report windows retain each product's dates/time zone.

## Search dynamics

| Metric           | Previous 28 days | Recent 28 days | Change                 |
| ---------------- | ---------------: | -------------: | ---------------------- |
| Clicks           |               19 |             56 | +37 / +194.7%          |
| Impressions      |              711 |            998 | +287 / +40.4%          |
| CTR              |             2.7% |           5.6% | +2.9 percentage points |
| Average position |             10.9 |           10.6 | slightly better        |

| Metric           | Oct 25–31 | Nov 1–7 |
| ---------------- | --------: | ------: |
| Clicks           |        11 |      21 |
| Impressions      |       234 |     276 |
| CTR              |      4.7% |    7.6% |
| Average position |      11.1 |    10.7 |

Weekly clicks +90.9% is only ten additional clicks. Month-level growth and weekly growth agree,
but the sample is still small; do not extrapolate a revenue forecast or guaranteed durable trend.

## Pages: recent / previous 28 days

| Page                                          | Clicks | Impressions |
| --------------------------------------------- | ------ | ----------- |
| `/`                                           | 42 / 8 | 507 / 196   |
| `/locations/huntsville-al`                    | 4 / 2  | 113 / 135   |
| `/locations/birmingham-al`                    | 3 / 2  | 51 / 64     |
| `/locations/cullman-al`                       | 3 / 0  | 44 / 55     |
| `/blog/french-bulldog-vs-english-bulldog`     | 1 / 0  | 163 / 14    |
| `/about`                                      | 1 / 1  | 63 / 100    |
| `/puppies`                                    | 1 / 0  | 29 / 96     |
| `/blog/ultimate-guide-for-new-bulldog-owners` | 1 / 0  | 4 / 0       |
| `/blog/high-carb-commercial-dog-food-risks`   | 0 / 1  | 40 / 53     |
| `/contact`                                    | 0 / 1  | 32 / 34     |

Homepage accounts for 42 of 56 clicks (75%) and +34 of the net +37 clicks. This concentration
is an opportunity and a dependency; it is not broad growth across every landing page.
Location pages collectively show some successful discovery but lower impressions in these
three examples. Birmingham's October 5 release is followed by 3 vs 2 clicks; two weeks of the
comparison straddle release and there is no controlled evidence of a causal lift.
The comparison article is getting exposure (163 impressions) with one click; that is early
informational reach, not a confirmed source of inquiries. Catalog exposure fell despite the
site-wide increase; inspect its query/intent fit before changing it.

Visible query examples include `french bulldogs for sale huntsville al` (2 clicks, 7 impressions),
`french bulldogs near me` (2/4), and one click each for `french bulldog puppies`, `bulldogs for
sale near me`, `french bulldogs for sale near me`, and `french bulldog puppies alabama`. This is
relevant commercial intent, but most rows have only one or two clicks. Query tables omit some
privacy-protected searches; do not sum visible rows to reconstruct total clicks.

## Indexing / technical health

- Submitted `/sitemap.xml`: Success, last read November 5, 40 discovered URLs.
- Submitted index report (November 6): **26 indexed / 14 not indexed**: 13 discovered-not-indexed,
  one crawled-not-indexed. All known URLs: 26 indexed / 17 excluded; the additional three have
  noindex. These are different populations.
- Discovered examples: `/puppies/bagel`, `/puppies/bambi`, `/puppies/benny`, `/puppies/betty`,
  `/puppies/cloudy`, `/puppies/cloudy-2`, `/puppies/gravy`, `/puppies/mocha`, `/puppies/muffin`,
  `/puppies/nugget` (first ten of thirteen, not the full inventory).
- The crawled-not-indexed example is `/puppies/cash`, report last crawl July 7.
- Individual URL Inspection: **Bagel not on Google**, discovered-not-indexed, no crawl date.
  Its public page says Unavailable / found a home. This example is not a missing currently
  available offer. It does not prove the status of all other excluded puppies.
- Individual URL Inspection: **Nippet on Google / Page is indexed**. The public Bagel page's
  related listing currently presents Nippet as Available. Product snippet and Merchant listing
  each show one valid item with non-critical issues in Nippet's individual inspection. Field
  details were not audited; do not invent missing fields or mark it critically invalid.
- Repo policy intentionally keeps sold profiles public/indexable and disables reservations;
  do not auto-archive, remove from sitemap or add noindex as a blanket fix.
- Mobile and desktop CWV: insufficient field data (November 8 report). This is not a pass or
  a failure; a separate lab/mobile performance check would be needed for a speed verdict.
- Manual actions and Security issues: No issues detected. No mass reindexing submitted.

## GA4: same October 11–November 7 window

Snapshot: **79 active users**, 72 new users, average engagement 1m 26s. Events report: 79 total
users, 745 page_view, 124 session_start, 1,228 total events. These are instrumented measurements,
not unique customers or a sale count.

Session-source snapshot examples:

| Session source / medium    | Sessions |
| -------------------------- | -------: |
| facebook.com / referral    |       44 |
| google / organic           |       42 |
| (direct) / (none)          |       19 |
| vercel.com / referral      |        8 |
| m.facebook.com / referral  |        5 |
| chatgpt.com / ai-assistant |        2 |
| ig / social                |        2 |

Do not equate 56 GSC clicks with 42 GA4 organic sessions: sessions and clicks, consent, product
time zones and processing differ. GA4 is not just SEO traffic; social is also material. Vercel
referrals show possible development/internal traffic; they are not proof that every such session
is internal. Internal/test exclusion was not verified.

Events relevant to outcomes:

| Event                         | Count | Users | Interpretation                                         |
| ----------------------------- | ----: | ----: | ------------------------------------------------------ |
| `ads_conversion_Contact_Us_1` |    23 |     9 | Trigger definition not verified; cannot label 23 leads |
| `contact_click`               |     7 |     3 | Click intent, not completed contact                    |
| `contact_copy`                |     2 |     2 | Copied contact information                             |
| `form_start`                  |     1 |     1 | Form started                                           |
| `form_submit`                 |     1 |     1 | Submit event                                           |
| `form_success`                |     1 |     1 | Instrumented success                                   |
| `generate_lead`               |     1 |     1 | Instrumented lead event                                |

Local `components/contact-form.tsx` emits form_success and generate_lead together after
state.status === success, guarded per success cycle. They describe the same success and must
not be added as two leads. Production code parity, reception receipt, spam/test exclusion and
organic attribution of this one event were not verified. No income or completed sale is proved.
Reported $0 tracked revenue is not evidence that the business earned nothing.

## Priorities

1. **P1 — Reliable outcome measurement:** audit `ads_conversion_Contact_Us_1` trigger and relation
   to success events; define one primary success action, preserve contact clicks as intent.
   Separate test/internal traffic and check reception outcomes; do not run a new live form/payment
   merely to fill the report.
2. **P1 — Keep a clear path from homepage to available puppies / contact.** Homepage is the main
   organic entry. Check real available-puppy metadata/internal links/sitemap coverage first.
   Nippet is indexed; do not report an urgent rescue based on sold Bagel.
3. **P2 — Extend local commercial visibility.** Monitor Huntsville, Birmingham and Cullman with
   complete windows; keep facts about pickup/delivery and health testing owner-verified. Do not
   roll out more near-duplicate location pages on the basis of a few clicks.
4. **P2 — Informational content:** investigate the comparison article's actual queries/snippet
   and contextual catalog links; its 163 impressions / one click warrant observation, not a
   site-wide rewrite. Keep medical claims evidence-based and vet-reviewed where relevant.
5. **P2 — Individual indexing triage:** classify the remaining excluded profiles by current
   available/sold state before deciding on crawl requests, richer content or link improvements.
   Review Nippet's non-critical structured-data fields separately, using truthful applicable data.
6. Repeat 28-day review after a full new window; no automatic reminder was created.

## Evidence / validation

- [GSC performance](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fexoticbulldoglegacy.com%2F)
- [GA4 property](https://analytics.google.com/analytics/web/#/a375999157p514270337/reports/intelligenthome)
- [Previous full September 19 report](SEO-GSC-report-2026-09-19.md)
- [SEO plan](docs/planning/SEO_PLAN.md)

Documentation-only task: check changed Markdown formatting and local document links. Full
`npm run verify` was not run because no runtime code changed and its E2E suite is unnecessary
for a browser-observation report. No commit, push or deployment performed.
