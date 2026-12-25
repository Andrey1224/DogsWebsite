import { z } from 'zod';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;
const CLICK_ID_KEYS = ['gclid', 'fbclid', 'msclkid'] as const;

// Values come from the visitor's URL, so keep only short, plain labels.
const label = z
  .string()
  .regex(/^[\w .+-]{1,80}$/)
  .optional()
  .catch(undefined);

const visitSourceSchema = z.object({
  utm_source: label,
  utm_medium: label,
  utm_campaign: label,
  /** Name of the ad/click identifier in the URL, never its value. */
  click_id: z.enum(CLICK_ID_KEYS).optional().catch(undefined),
  /** Host of the external site the visitor came from. */
  referrer: label,
  landing_path: z
    .string()
    .regex(/^\/[\w/.-]{0,159}$/)
    .optional()
    .catch(undefined),
});

export type VisitSource = z.infer<typeof visitSourceSchema>;

export function readVisitSource(href: string, referrer: string): VisitSource {
  const url = new URL(href);
  let referrerHost: string | undefined;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '');
    referrerHost = host === url.hostname.replace(/^www\./, '') ? undefined : host;
  } catch {
    // No referrer: direct visit, or the previous site hides it.
  }

  return visitSourceSchema.parse({
    ...Object.fromEntries(UTM_KEYS.map((key) => [key, url.searchParams.get(key) ?? undefined])),
    click_id: CLICK_ID_KEYS.find((key) => url.searchParams.has(key)),
    referrer: referrerHost,
    landing_path: url.pathname,
  });
}

/**
 * Remembers how the visitor arrived. Kept in page memory only: nothing is written to the
 * device, and it leaves the browser only if the visitor submits the contact form.
 */
export function captureVisitSource(): void {
  try {
    window.__visitSource = readVisitSource(window.location.href, document.referrer);
  } catch {
    // Attribution must never break the page.
  }
}

/** Never throws: a missing or malformed source must not block an inquiry. */
export function parseVisitSource(value: string | undefined): VisitSource | null {
  if (!value || value.length > 1000) return null;
  try {
    const result = visitSourceSchema.safeParse(JSON.parse(value));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

const CAMPAIGN_LABELS: Record<string, string> = {
  gbp: 'Google Business Profile',
  fb_page: 'Facebook page',
  ig_bio: 'Instagram profile',
};

const REFERRER_LABELS: [RegExp, string][] = [
  [/(^|\.)google\.[a-z.]+$/, 'Google search'],
  [/(^|\.)bing\.com$/, 'Bing search'],
  [/(^|\.)(facebook\.com|fb\.com)$/, 'Facebook'],
  [/(^|\.)instagram\.com$/, 'Instagram'],
  [/(^|\.)(chatgpt|openai)\.com$/, 'ChatGPT'],
];

const CLICK_ID_LABELS = { gclid: 'Google Ads', fbclid: 'Facebook', msclkid: 'Microsoft Ads' };

/** Plain-language source for the owner's email. */
export function describeVisitSource(source: VisitSource | null): string {
  if (!source) return 'Unknown';
  const { utm_source, utm_campaign, click_id, referrer } = source;

  if (utm_campaign && Object.hasOwn(CAMPAIGN_LABELS, utm_campaign)) {
    return CAMPAIGN_LABELS[utm_campaign];
  }
  if (utm_source) return utm_campaign ? `${utm_source} (${utm_campaign})` : utm_source;

  const known = referrer && REFERRER_LABELS.find(([pattern]) => pattern.test(referrer))?.[1];
  if (click_id && click_id !== 'fbclid') return CLICK_ID_LABELS[click_id];
  if (known) return known;
  if (click_id) return CLICK_ID_LABELS[click_id];
  return referrer ?? 'Direct visit or unknown';
}
