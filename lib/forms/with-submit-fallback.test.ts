import { describe, expect, it, vi } from 'vitest';

import { SUBMIT_FAILED_MESSAGE, withSubmitFallback } from './with-submit-fallback';

type State = { status: 'idle' | 'error' | 'success'; message?: string };
const idle: State = { status: 'idle' };

describe('withSubmitFallback', () => {
  it('passes the action result through', async () => {
    const submit = withSubmitFallback<State>(async () => ({ status: 'success' }));
    expect(await submit(idle, new FormData())).toEqual({ status: 'success' });
  });

  it('returns an error state when the request fails', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const submit = withSubmitFallback<State>(async () => {
      throw new Error('network');
    });
    expect(await submit(idle, new FormData())).toEqual({
      status: 'error',
      message: SUBMIT_FAILED_MESSAGE,
    });
    consoleError.mockRestore();
  });
});
