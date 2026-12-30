'use server';

import { headers } from 'next/headers';

import { describeVisitSource, parseVisitSource } from '@/lib/attribution/visit-source';
import { CONTACT_DETAILS } from '@/lib/config/contact';
import { checkInquiryRateLimit } from '@/lib/inquiries/rate-limit';
import { inquirySubmissionSchema } from '@/lib/inquiries/schema';
import { WAITLIST_PATH } from '@/lib/inquiries/waitlist';
import { isLikelyBot } from '@/lib/security/bot-check';
import { createServiceRoleClient } from '@/lib/supabase/client';
import { sendOwnerNotification } from '@/lib/emails/owner-notification';
import { sendCustomerConfirmation } from '@/lib/emails/customer-confirmation';

export type ContactFormStatus = 'idle' | 'error' | 'success';

export type ContactFormState = {
  status: ContactFormStatus;
  message?: string;
  fieldErrors?: Partial<Record<string, string>>;
};

function extractFieldErrors(error: unknown): Partial<Record<string, string>> {
  if (typeof error !== 'object' || !error) {
    return {};
  }

  if ('flatten' in error && typeof error.flatten === 'function') {
    const flattened = error.flatten();
    const allowed = new Set(['name', 'email', 'phone', 'message']);
    const fieldEntries = Object.entries(flattened.fieldErrors ?? {})
      .map(([key, value]) => {
        const message = Array.isArray(value) && value.length > 0 ? value[0] : undefined;
        return [key, message] as const;
      })
      .filter(([key, value]) => Boolean(value) && allowed.has(key));

    return Object.fromEntries(fieldEntries) as Partial<Record<string, string>>;
  }

  return {};
}

function asString(value: FormDataEntryValue | null): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

type HeaderLike = Awaited<ReturnType<typeof headers>>;

function getClientIp(headerList: HeaderLike): string | null {
  const forwarded = headerList.get('x-forwarded-for');
  if (!forwarded) return null;
  const first = forwarded.split(',')[0]?.trim();
  return first || null;
}

export async function submitContactInquiry(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const shape = {
    name: asString(formData.get('name')),
    email: asString(formData.get('email')),
    phone: asString(formData.get('phone')),
    message: asString(formData.get('message')),
    puppyId: asString(formData.get('puppyId')),
    puppySlug: asString(formData.get('puppySlug')),
    contextPath: asString(formData.get('contextPath')),
  };

  const parsed = inquirySubmissionSchema.safeParse(shape);

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Please correct the highlighted fields.',
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  const submission = parsed.data;
  const headerList = await headers();
  const clientIp = getClientIp(headerList);
  const rateLimitResult = await checkInquiryRateLimit({
    email: submission.email,
    clientIp,
  });

  if (!rateLimitResult.ok) {
    return {
      status: 'error',
      message: rateLimitResult.message,
    };
  }

  if (await isLikelyBot()) {
    return {
      status: 'error',
      message: `We couldn't send your message automatically. Please call or text us at ${CONTACT_DETAILS.phone.display}.`,
    };
  }

  const referer = headerList.get('referer') || undefined;
  const userAgent = headerList.get('user-agent') || undefined;
  const host = headerList.get('host') || undefined;
  const visitSource = parseVisitSource(asString(formData.get('visitSource')));

  try {
    const supabase = createServiceRoleClient();
    const { error } = await supabase.from('inquiries').insert({
      source: 'form',
      name: submission.name,
      email: submission.email,
      phone: submission.phone ?? null,
      message: submission.message,
      puppy_id: submission.puppyId ?? null,
      utm: {
        ...visitSource,
        host,
        referer,
        user_agent: userAgent,
        context_path: submission.contextPath ?? null,
        puppy_slug: submission.puppySlug ?? null,
      },
      client_ip: clientIp ?? null,
    });

    if (error) {
      console.error('Failed to persist inquiry', error);
      return {
        status: 'error',
        message: "We couldn't save your inquiry. Please try again shortly.",
      };
    }
  } catch (clientError) {
    if (process.env.NODE_ENV === 'production') {
      console.error('Supabase service role client misconfigured.', clientError);
      return {
        status: 'error',
        message: "We couldn't save your inquiry. Please try again shortly.",
      };
    }
    console.warn(
      'Supabase service role client unavailable; skipping inquiry persistence in non-production environment.',
      clientError,
    );
  }

  // Wait for delivery: the serverless function can be frozen as soon as it responds,
  // which would drop emails that are still in flight. Failures never fail the submission.
  const emailResults = await Promise.allSettled([
    sendOwnerNotification({
      inquiry: {
        name: submission.name,
        email: submission.email,
        phone: submission.phone,
        message: submission.message,
        puppy_id: submission.puppyId,
        puppy_slug: submission.puppySlug,
        created_at: new Date().toISOString(),
        source: describeVisitSource(visitSource),
      },
    }),
    sendCustomerConfirmation({
      name: submission.name,
      email: submission.email,
      kind: submission.contextPath === WAITLIST_PATH ? 'waitlist' : 'inquiry',
    }),
  ]);
  for (const result of emailResults) {
    if (result.status === 'rejected') {
      console.error('Email notification failed:', result.reason);
    }
  }

  return {
    status: 'success',
    message:
      "Thanks for reaching out! We'll respond within one business day with next steps and availability.",
  };
}
