import { describe, expect, it } from 'vitest';
import { stripSensitiveEventParams } from './sensitive-params';

describe('stripSensitiveEventParams', () => {
  it('returns undefined when given undefined', () => {
    expect(stripSensitiveEventParams(undefined)).toBeUndefined();
  });

  it('strips known PII/identifier keys', () => {
    const result = stripSensitiveEventParams({
      email: 'test@example.com',
      phone: '555-1234',
      name: 'Jane Doe',
      first_name: 'Jane',
      last_name: 'Doe',
      address: '123 Main St',
      message: 'Please call me',
      password: 'hunter2',
      token: 'abc123',
      access_token: 'abc123',
      auth: 'Bearer x',
      authorization: 'Bearer x',
      code: 'abc',
      key: 'abc',
      secret: 'abc',
      session: 'abc',
      session_id: 'cs_test_123',
      jwt: 'eyJ',
      user_id: 'u1',
      customer_id: 'cus_1',
      order_id: 'order_1',
    });

    expect(result).toEqual({});
  });

  it('is case-insensitive', () => {
    const result = stripSensitiveEventParams({ Email: 'test@example.com', TOKEN: 'abc' });
    expect(result).toEqual({});
  });

  it('matches a sensitive fragment anywhere in the key, in any naming style', () => {
    const result = stripSensitiveEventParams({
      customer_email: 'test@example.com',
      contactPhone: '555-1234',
      user_email_address: 'test@example.com',
      'E-Mail': 'test@example.com',
      customerId: 'cus_1',
      customer_name: 'Jane Doe',
      stripeSessionId: 'cs_test_123',
    });
    expect(result).toEqual({});
  });

  it('drops unknown nested objects and arrays entirely', () => {
    const result = stripSensitiveEventParams({
      user: { email: 'test@example.com' },
      details: { nested: { deep: 'x' } },
      list: ['test@example.com'],
      breed: 'french_bulldog',
    });
    expect(result).toEqual({ breed: 'french_bulldog' });
  });

  it('keeps GA4 items as flat objects and filters each one', () => {
    const result = stripSensitiveEventParams({
      items: [
        {
          item_id: 'sunny',
          item_name: 'Sunny',
          price: 3000,
          customer_email: 'test@example.com',
          user: { email: 'test@example.com' },
        },
        'test@example.com',
        ['test@example.com'],
        null,
      ],
    });
    expect(result).toEqual({ items: [{ item_id: 'sunny', item_name: 'Sunny', price: 3000 }] });
  });

  it('keeps only primitive content_ids', () => {
    const result = stripSensitiveEventParams({
      content_ids: ['sunny', 7, { email: 'test@example.com' }, ['x']],
    });
    expect(result).toEqual({ content_ids: ['sunny', 7] });
  });

  it('keeps every flat param the site sends today', () => {
    const params = {
      puppy_name: 'Sunny',
      puppy_status: 'available',
      error_code: 'MISSING_CHECKOUT_URL',
      deposit_amount: 300,
      payment_provider: 'stripe',
      payment_type: 'deposit',
      channel: 'call',
      href: '/contact',
      context_path: '/contact',
      location: 'contact_page',
      method: 'contact_form',
      page_title: 'Contact',
      content_category: 'French Bulldog',
      content_type: 'product',
    };
    expect(stripSensitiveEventParams(params)).toEqual(params);
  });

  it('keeps app-controlled safe keys', () => {
    const result = stripSensitiveEventParams({
      puppy_slug: 'sunny',
      breed: 'french_bulldog',
      content_name: 'Sunny',
      value: 300,
      currency: 'USD',
    });

    expect(result).toEqual({
      puppy_slug: 'sunny',
      breed: 'french_bulldog',
      content_name: 'Sunny',
      value: 300,
      currency: 'USD',
    });
  });
});
