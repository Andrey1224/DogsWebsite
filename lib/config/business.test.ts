import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const ORIGINAL_ENV = { ...process.env };

describe('BUSINESS_PROFILE', () => {
  beforeEach(() => {
    Object.assign(process.env, ORIGINAL_ENV);
  });

  afterEach(() => {
    Object.assign(process.env, ORIGINAL_ENV);
  });

  it('never exposes a street address or coordinates, even when env vars provide them', async () => {
    vi.resetModules();
    process.env.NEXT_PUBLIC_CONTACT_ADDRESS = '123 Maple St, Birmingham, AL 35203, USA';
    process.env.NEXT_PUBLIC_CONTACT_LATITUDE = '34.1234';
    process.env.NEXT_PUBLIC_CONTACT_LONGITUDE = '-85.9876';

    const { BUSINESS_PROFILE } = await import('./business');

    expect(BUSINESS_PROFILE.address).toEqual({
      addressLocality: 'Falkville',
      addressRegion: 'AL',
      postalCode: '35622',
      addressCountry: 'US',
      display: 'Falkville, AL',
    });
    expect(JSON.stringify(BUSINESS_PROFILE)).not.toMatch(/Maple|34\.1234|85\.9876/);
    expect(BUSINESS_PROFILE.mapEmbedUrl).toContain('q=Falkville%2C%20AL%2035622');
    expect(BUSINESS_PROFILE.directionsUrl).toContain('destination=Falkville%2C%20AL%2035622');
  });

  it('parses hours from semicolon-delimited string', async () => {
    vi.resetModules();
    process.env.NEXT_PUBLIC_CONTACT_HOURS = JSON.stringify([
      { day: 'Mon', opens: '09:00', closes: '17:00' },
      { day: 'Tue', opens: '10:00', closes: '18:00' },
    ]);

    const { BUSINESS_PROFILE } = await import('./business');

    expect(BUSINESS_PROFILE.hours).toEqual([
      { day: 'Mon', opens: '09:00', closes: '17:00' },
      { day: 'Tue', opens: '10:00', closes: '18:00' },
    ]);
  });
});
