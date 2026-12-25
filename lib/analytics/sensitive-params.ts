/**
 * Denylist of event-param keys that must never reach GA4 or Meta, even after consent is
 * granted. Consent controls whether analytics run at all — it never authorizes sending
 * raw form input (name, email, phone, message, etc.) or identifiers (tokens, session/order/
 * customer IDs) to a third party.
 *
 * Fragments match anywhere in the key, ignoring case and separators, so `customer_email`,
 * `contactPhone` and `customerId` are caught as well.
 */
const SENSITIVE_KEY_FRAGMENTS = [
  'email',
  'e-mail',
  'phone',
  'telephone',
  'name',
  'first_name',
  'last_name',
  'address',
  'message',
  'password',
  'pass',
  'token',
  'access_token',
  'auth',
  'authorization',
  'code',
  'key',
  'secret',
  'session',
  'session_id',
  'jwt',
  'user_id',
  'customer_id',
  'order_id',
].map(normalizeKey);

/** App-controlled keys that contain a fragment above ("name", "code") but carry no visitor data. */
const SAFE_KEYS = new Set(['content_name', 'item_name', 'puppy_name', 'error_code']);

/** `customer_email`, `customer-email` and `customerEmail` all become `customeremail`. */
function normalizeKey(key: string): string {
  return key.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function isSensitiveKey(key: string): boolean {
  if (SAFE_KEYS.has(key)) return false;
  const normalized = normalizeKey(key);
  return SENSITIVE_KEY_FRAGMENTS.some((fragment) => normalized.includes(fragment));
}

function isNested(value: unknown): boolean {
  return typeof value === 'object' && value !== null;
}

function stripFlat(params: object): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(params).filter(([key, value]) => !isSensitiveKey(key) && !isNested(value)),
  );
}

/**
 * Drops sensitive keys and every nested object or array, except the two shapes the site sends:
 * GA4 `items` (flat product objects, filtered by the same rules) and Meta `content_ids`.
 */
export function stripSensitiveEventParams(
  params?: Record<string, unknown>,
): Record<string, unknown> | undefined {
  if (!params) return undefined;

  const result = stripFlat(params);
  if (Array.isArray(params.items)) {
    result.items = params.items
      .filter((item): item is object => isNested(item) && !Array.isArray(item))
      .map(stripFlat);
  }
  if (Array.isArray(params.content_ids)) {
    result.content_ids = params.content_ids.filter(
      (id) => typeof id === 'string' || typeof id === 'number',
    );
  }
  return result;
}
