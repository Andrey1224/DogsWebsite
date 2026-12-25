import { test as base } from '@playwright/test';

export { expect } from '@playwright/test';
export type { Locator, Page } from '@playwright/test';

/** Marks responses answered here instead of by the real analytics service. */
export const BLOCKED_ANALYTICS_HEADER = 'x-e2e-analytics-blocked';

const ANALYTICS_HOSTS =
  /(^|\.)(google-analytics\.com|analytics\.google\.com|doubleclick\.net|googleadservices\.com|facebook\.com|facebook\.net)$/;

export function isAnalyticsDelivery(url: URL): boolean {
  return (
    ANALYTICS_HOSTS.test(url.hostname) ||
    // Google also receives hits on www.google.com; Maps embeds on that host must keep working.
    (/^www\.google\./.test(url.hostname) && /^\/(g|ccm|pagead)\//.test(url.pathname)) ||
    // Our own endpoint forwards events to Meta with the server-side token.
    url.pathname === '/api/analytics/meta'
  );
}

/**
 * Local runs use the production GA4 and Meta IDs from `.env.local`, so test traffic would be
 * counted as real visitors. Every spec must import `test` from this file. The gtag.js script
 * itself still loads, and requests stay visible to `page.on('request')`.
 */
export const test = base.extend({
  context: async ({ context }, runTest) => {
    await context.route(isAnalyticsDelivery, (route) => {
      const isScript = route.request().resourceType() === 'script';
      return route.fulfill({
        status: isScript ? 200 : 204,
        contentType: isScript ? 'application/javascript' : undefined,
        headers: { [BLOCKED_ANALYTICS_HEADER]: '1' },
        body: '',
      });
    });
    await runTest(context);
  },
});
