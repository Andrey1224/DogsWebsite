import { checkBotId } from 'botid/server';

/**
 * Invisible bot check for the public forms. The page path of every form that calls this must be
 * listed in `instrumentation-client.ts`, otherwise real visitors are classified as bots.
 *
 * Fails open: an outage of the check must never cost us a family's inquiry.
 */
export async function isLikelyBot(): Promise<boolean> {
  try {
    const { isBot } = await checkBotId();
    return isBot;
  } catch (error) {
    console.error('Bot check unavailable; allowing the submission.', error);
    return false;
  }
}
