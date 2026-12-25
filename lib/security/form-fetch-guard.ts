const FORM_TIMEOUT_MS = 25_000;
// BotID loads this script on the first protected request. After a failed load it leaves the tag
// behind and later requests wait on it forever, so the tag is removed to let a retry start clean.
const BOTID_SCRIPT_SELECTOR = 'script[src*="/a-4-a/c.js"]';

/**
 * Makes POSTs from the public form pages fail instead of hanging. Install after `initBotId()`.
 *
 * The timeout has to live at the fetch level: React keeps a form pending until the server action's
 * own request settles, so a timeout around the action cannot release the button.
 */
export function installFormFetchGuard(paths: string[], timeoutMs: number = FORM_TIMEOUT_MS) {
  const innerFetch = window.fetch;

  window.fetch = async (input, init) => {
    const isRequest = input instanceof Request;
    const url = new URL(isRequest ? input.url : input, window.location.href);
    const method = init?.method ?? (isRequest ? input.method : 'GET');
    const isFormPost =
      method.toUpperCase() === 'POST' &&
      url.origin === window.location.origin &&
      paths.includes(url.pathname);

    if (!isFormPost) return innerFetch(input, init);

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        innerFetch(input, init),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error('Form request timed out')), timeoutMs);
        }),
      ]);
    } catch (error) {
      document.querySelectorAll(BOTID_SCRIPT_SELECTOR).forEach((script) => script.remove());
      throw error;
    } finally {
      clearTimeout(timer);
    }
  };
}
