/**
 * Server Actions for Puppy Detail Page
 *
 * Handles server-side operations for puppy reservations including
 * Stripe Checkout Session creation.
 *
 * @see https://stripe.com/docs/payments/checkout/how-checkout-works
 */

'use server';

import { stripe } from '@/lib/stripe/client';
import { getPuppyBySlug } from '@/lib/supabase/queries';
import type { CreateCheckoutSessionParams } from '@/lib/stripe/types';
import { ReservationQueries } from '@/lib/reservations/queries';
import {
  formatStripeDepositAmount,
  getStripeDepositAmountCents,
} from '@/lib/payments/stripe-deposit';
import { usdToCents } from '@/lib/utils/currency';
import {
  assertReservationsEnabled,
  ReservationsDisabledError,
} from '@/lib/reservations/reservation-guard';
import type { AnalyticsIdentifiers } from '@/lib/analytics/types';

/**
 * Result of checkout session creation
 */
export interface CreateCheckoutSessionResult {
  success: boolean;
  sessionUrl?: string;
  error?: string;
  errorCode?: 'PUPPY_NOT_FOUND' | 'PUPPY_NOT_AVAILABLE' | 'RESERVATIONS_DISABLED' | 'STRIPE_ERROR';
}

function normalizeAnalyticsIdentifier(value?: string): string | undefined {
  const normalized = value?.trim();
  return normalized && /^[A-Za-z0-9._-]{1,128}$/.test(normalized) ? normalized : undefined;
}

/**
 * Create a Stripe Checkout Session for a puppy deposit or full-price payment
 *
 * Flow:
 * 1. Validate puppy exists and is available
 * 2. Create Stripe Checkout Session with metadata
 * 3. Return session URL for client redirect
 *
 * @param puppySlug - Puppy slug from URL
 * @param paymentType - 'deposit' for the standard hold, 'full' to pay the puppy's full price
 * @returns Result with session URL or error
 */
export async function createCheckoutSession(
  puppySlug: string,
  paymentType: 'deposit' | 'full',
  analyticsIdentifiers: AnalyticsIdentifiers = {},
): Promise<CreateCheckoutSessionResult> {
  try {
    assertReservationsEnabled();

    // Step 1: Fetch puppy data
    const puppy = await getPuppyBySlug(puppySlug);

    if (!puppy) {
      return {
        success: false,
        error: 'Puppy not found',
        errorCode: 'PUPPY_NOT_FOUND',
      };
    }

    if (!puppy.id) {
      throw new Error('Puppy record missing primary key');
    }

    if (puppy.slug !== puppySlug) {
      throw new Error('Slug mismatch: outdated client data');
    }

    // Step 2: Validate puppy is available
    if (puppy.status !== 'available') {
      return {
        success: false,
        error: `This puppy is ${puppy.status} and cannot be reserved`,
        errorCode: 'PUPPY_NOT_AVAILABLE',
      };
    }

    const hasActiveReservation = await ReservationQueries.hasActiveReservation(puppy.id);
    if (hasActiveReservation) {
      return {
        success: false,
        error: 'Reservation in progress - please try again in ~15 minutes',
        errorCode: 'PUPPY_NOT_AVAILABLE',
      };
    }

    // Step 3: Determine the amount to charge from server-only config/puppy data.
    if (paymentType === 'full' && !puppy.price_usd) {
      return {
        success: false,
        error: 'Full price unavailable for this puppy',
        errorCode: 'PUPPY_NOT_AVAILABLE',
      };
    }

    const depositAmountCents = getStripeDepositAmountCents();
    const depositAmountLabel = formatStripeDepositAmount(depositAmountCents);
    const amountCents =
      paymentType === 'full' ? usdToCents(puppy.price_usd ?? 0) : depositAmountCents;
    const gaClientId = normalizeAnalyticsIdentifier(analyticsIdentifiers.clientId);
    const gaSessionId = normalizeAnalyticsIdentifier(analyticsIdentifiers.sessionId);

    // Step 4: Get site URL for redirect URLs
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    if (process.env.PLAYWRIGHT_MOCK_RESERVATION === 'true') {
      return {
        success: true,
        sessionUrl: `/mock-checkout?puppy=${encodeURIComponent(puppy.slug || puppySlug)}&paymentType=${paymentType}`,
      };
    }

    // Step 5: Create Stripe Checkout Session
    const params: CreateCheckoutSessionParams = {
      puppyId: puppy.id,
      puppySlug: puppy.slug || '',
      puppyName: puppy.name || 'Bulldog Puppy',
      amountCents,
      paymentType,
      customerEmail: 'collected_at_checkout', // Stripe collects and returns actual email
      successUrl: `${siteUrl}/puppies/${puppySlug}/reserved?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${siteUrl}/puppies/${puppySlug}`,
    };

    const lineItemName =
      paymentType === 'full'
        ? `Full Payment for ${params.puppyName}`
        : `Deposit for ${params.puppyName}`;
    const lineItemDescription =
      paymentType === 'full'
        ? `Purchase ${params.puppyName} in full`
        : `Reserve your ${params.puppyName} with a ${depositAmountLabel} deposit`;

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: params.amountCents,
            product_data: {
              name: lineItemName,
              description: lineItemDescription,
              images: puppy.photo_urls?.[0] ? [puppy.photo_urls[0]] : undefined,
            },
          },
          quantity: 1,
        },
      ],
      customer_creation: 'always', // Always create a Stripe customer
      phone_number_collection: {
        enabled: true, // Collect phone number
      },
      metadata: {
        puppy_id: params.puppyId,
        puppy_slug: params.puppySlug,
        puppy_name: params.puppyName,
        customer_email: params.customerEmail,
        channel: 'site',
        payment_type: paymentType,
        ...(gaClientId ? { ga_client_id: gaClientId } : {}),
        ...(gaSessionId ? { ga_session_id: gaSessionId } : {}),
      },
      payment_intent_data: {
        // Statement descriptor appears on customer's bank statement
        // Max 22 characters for clarity
        statement_descriptor: 'EXOTIC BULLDOG LEGACY',
      },
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      // Expire session after 24 hours (default)
      expires_at: Math.floor(Date.now() / 1000) + 24 * 60 * 60,
    });

    console.log(`[Checkout Session] Created session for puppy ${puppy.slug}: ${session.id}`);

    return {
      success: true,
      sessionUrl: session.url || undefined,
    };
  } catch (error) {
    if (error instanceof ReservationsDisabledError) {
      return {
        success: false,
        error: error.message,
        errorCode: 'RESERVATIONS_DISABLED',
      };
    }

    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error(`[Checkout Session] Error creating session: ${errorMessage}`);

    return {
      success: false,
      error: errorMessage,
      errorCode: 'STRIPE_ERROR',
    };
  }
}
