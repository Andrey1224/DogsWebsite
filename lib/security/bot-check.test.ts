import { beforeEach, describe, expect, it, vi } from 'vitest';

import { isLikelyBot } from './bot-check';

const checkBotId = vi.hoisted(() => vi.fn());
vi.mock('botid/server', () => ({ checkBotId }));

describe('isLikelyBot', () => {
  beforeEach(() => {
    checkBotId.mockReset();
  });

  it.each([true, false])('returns the BotID verdict (%s)', async (isBot) => {
    checkBotId.mockResolvedValue({ isBot });
    expect(await isLikelyBot()).toBe(isBot);
  });

  it('lets the visitor through when the check is unavailable', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    checkBotId.mockRejectedValue(new Error('no OIDC token'));
    expect(await isLikelyBot()).toBe(false);
    consoleError.mockRestore();
  });
});
