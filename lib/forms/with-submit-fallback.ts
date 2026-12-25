export const SUBMIT_FAILED_MESSAGE =
  "We couldn't send this right now. Please check your connection and try again, or call or text us instead.";

type SubmitErrorState = { status: 'error'; message: string };

/**
 * Wraps a form server action on the client so that a failed request (dropped connection, blocked
 * bot-check script, timeout from `form-fetch-guard.ts`) shows a message instead of crashing the page.
 */
export function withSubmitFallback<State>(
  action: (prevState: State, formData: FormData) => Promise<State>,
) {
  return async (prevState: State, formData: FormData): Promise<State | SubmitErrorState> => {
    try {
      return await action(prevState, formData);
    } catch (error) {
      console.error('Form submission failed', error);
      return { status: 'error', message: SUBMIT_FAILED_MESSAGE };
    }
  };
}
