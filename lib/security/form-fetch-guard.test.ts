import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { installFormFetchGuard } from './form-fetch-guard';

describe('installFormFetchGuard', () => {
  const originalFetch = window.fetch;
  const inner = vi.fn();

  beforeEach(() => {
    inner.mockReset();
    window.fetch = inner;
    installFormFetchGuard(['/contact'], 5);
  });

  afterEach(() => {
    window.fetch = originalFetch;
    document.head.innerHTML = '';
  });

  it('rejects a hanging form post and clears the stuck bot-check script', async () => {
    const script = document.createElement('script');
    script.setAttribute('src', '/id/a-4-a/c.js?i=0');
    script.type = 'text/plain';
    document.head.appendChild(script);
    inner.mockReturnValue(new Promise(() => {}));

    await expect(window.fetch('/contact?puppy=bella', { method: 'POST' })).rejects.toThrow(
      /timed out/,
    );
    expect(document.querySelector('script')).toBeNull();
  });

  it('returns the response of a normal form post', async () => {
    const response = { ok: true };
    inner.mockResolvedValue(response);
    expect(await window.fetch('/contact', { method: 'POST' })).toBe(response);
  });

  it('does not time out other requests', async () => {
    const response = { ok: true };
    inner.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve(response), 20)),
    );
    expect(await window.fetch('/api/other', { method: 'POST' })).toBe(response);
    expect(await window.fetch('/contact')).toBe(response);
  });
});
