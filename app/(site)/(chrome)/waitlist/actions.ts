'use server';

import { submitContactInquiry } from '@/app/(site)/(chrome)/contact/actions';
import type { ContactFormState } from '@/app/(site)/(chrome)/contact/actions';
import {
  WAITLIST_NOTE_MAX_LENGTH,
  WAITLIST_PATH,
  buildWaitlistMessage,
  parseWaitlistBreed,
} from '@/lib/inquiries/waitlist';

/**
 * Saves a waitlist request as an inquiry, so it shares the contact form's validation, rate limit,
 * bot check, storage, and emails.
 */
export async function joinWaitlist(
  prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const breed = parseWaitlistBreed(formData.get('breed'));
  const rawNote = formData.get('note');
  const note = typeof rawNote === 'string' ? rawNote.trim() : '';

  const fieldErrors: Record<string, string> = {};
  if (!breed) fieldErrors.breed = 'Choose a breed';
  if (note.length > WAITLIST_NOTE_MAX_LENGTH) {
    fieldErrors.note = `Note should be under ${WAITLIST_NOTE_MAX_LENGTH} characters`;
  }
  if (!breed || fieldErrors.note) {
    return { status: 'error', message: 'Please correct the highlighted fields.', fieldErrors };
  }

  const inquiry = new FormData();
  for (const field of ['name', 'email', 'phone', 'visitSource']) {
    const value = formData.get(field);
    if (typeof value === 'string') inquiry.set(field, value);
  }
  inquiry.set('message', buildWaitlistMessage(breed, note));
  inquiry.set('contextPath', WAITLIST_PATH);

  const result = await submitContactInquiry(prevState, inquiry);
  if (result.status !== 'success') return result;

  return {
    status: 'success',
    message: "We have your request. We'll contact you when we have news about a litter.",
  };
}
