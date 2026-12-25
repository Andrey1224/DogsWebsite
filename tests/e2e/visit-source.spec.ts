import { expect, test } from './fixtures';
import { presetConsent } from './helpers/consent';

// Read-only: fills nothing in and never submits the form.
test('the contact form remembers the landing labels after in-site navigation', async ({ page }) => {
  await presetConsent(page, 'denied');
  await page.goto('/?utm_source=google&utm_medium=organic&utm_campaign=gbp');
  await page.getByRole('navigation').getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);

  const field = page.locator('input[name="visitSource"]').first();
  await expect(field).toHaveValue(/"utm_campaign":"gbp"/);
  expect(JSON.parse(await field.inputValue())).toEqual({
    utm_source: 'google',
    utm_medium: 'organic',
    utm_campaign: 'gbp',
    landing_path: '/',
  });
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`menu links stay light in the ${colorScheme} theme`, async ({ page }) => {
    await presetConsent(page, 'denied');
    await page.emulateMedia({ colorScheme });
    await page.goto('/');

    const lightness = (link: Element) => {
      const context = document.createElement('canvas').getContext('2d')!;
      context.fillStyle = getComputedStyle(link).color;
      context.fillRect(0, 0, 1, 1);
      return Math.min(...context.getImageData(0, 0, 1, 1).data.slice(0, 3));
    };
    const desktopLink = page.getByRole('navigation').getByRole('link', { name: 'FAQ' }).first();
    expect(await desktopLink.evaluate(lightness)).toBeGreaterThan(180);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const mobileLink = page.locator('#mobile-menu').getByRole('link', { name: 'FAQ' });
    expect(await mobileLink.evaluate(lightness)).toBeGreaterThan(180);
  });
}
