'use client';

import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

import type { ContactFormState } from '@/app/(site)/(chrome)/contact/actions';
import { joinWaitlist } from '@/app/(site)/(chrome)/waitlist/actions';
import { useAnalytics } from '@/components/analytics-provider';
import { withSubmitFallback } from '@/lib/forms/with-submit-fallback';
import {
  WAITLIST_BREEDS,
  WAITLIST_NOTE_MAX_LENGTH,
  WAITLIST_PATH,
  type WaitlistBreed,
} from '@/lib/inquiries/waitlist';

const submitWaitlist = withSubmitFallback(joinWaitlist);
const INITIAL_STATE: ContactFormState = { status: 'idle' };

const labelClass = 'block text-sm font-semibold text-slate-200';
const inputClass =
  'mt-2 w-full rounded-xl border border-slate-700 bg-[#0B1120] px-4 py-3.5 text-white transition-colors focus:border-orange-500 focus:outline-none';

export function WaitlistForm({ defaultBreed }: { defaultBreed?: WaitlistBreed }) {
  const { trackEvent } = useAnalytics();
  const [state, formAction, isPending] = useActionState<ContactFormState, FormData>(
    submitWaitlist,
    INITIAL_STATE,
  );
  const id = useId();
  const submittedBreedRef = useRef<FormDataEntryValue | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const [visitSource, setVisitSource] = useState('');
  useEffect(() => {
    if (window.__visitSource) setVisitSource(JSON.stringify(window.__visitSource));
  }, []);

  useEffect(() => {
    if (state.status !== 'success') return;
    const params = {
      context_path: WAITLIST_PATH,
      location: 'waitlist_page',
      breed: submittedBreedRef.current,
    };
    trackEvent('form_success', params);
    trackEvent('generate_lead', { ...params, method: 'waitlist_form' });
    // The form is replaced, so keyboard and screen reader users need a new focus point.
    statusRef.current?.focus();
  }, [state, trackEvent]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // React resets a form after its action runs, which would clear the answers on an error.
    event.preventDefault();
    if (isPending) return;
    const formData = new FormData(event.currentTarget);
    submittedBreedRef.current = formData.get('breed');
    trackEvent('form_submit', {
      context_path: WAITLIST_PATH,
      location: 'waitlist_page',
      breed: submittedBreedRef.current,
    });
    startTransition(() => formAction(formData));
  };

  if (state.status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-8 text-center outline-none">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 text-green-400">
          <Check size={32} aria-hidden="true" />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-white">You&apos;re on the Waitlist</h2>
        <p className="text-slate-300">{state.message}</p>
        <Link
          href="/puppies"
          className="mt-6 inline-block text-sm font-bold text-orange-400! hover:underline"
        >
          See our current puppies
        </Link>
      </div>
    );
  }

  const fieldErrors = state.fieldErrors ?? {};
  const errorProps = (field: string) => ({
    'aria-invalid': Boolean(fieldErrors[field]),
    'aria-describedby': fieldErrors[field] ? `${id}-${field}-error` : undefined,
  });
  const renderError = (field: string) =>
    fieldErrors[field] ? (
      <p id={`${id}-${field}-error`} className="mt-2 text-sm text-red-400">
        {fieldErrors[field]}
      </p>
    ) : null;

  return (
    <form action={formAction} onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Join the Waitlist</h2>

      <fieldset aria-describedby={fieldErrors.breed ? `${id}-breed-error` : undefined}>
        <legend className={labelClass}>Which breed would you like?</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {WAITLIST_BREEDS.map((breed) => (
            <label
              key={breed.value}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 bg-[#0B1120] px-4 py-3.5 text-sm font-medium text-white transition-colors focus-within:border-orange-500 has-checked:border-orange-500"
            >
              <input
                type="radio"
                name="breed"
                value={breed.value}
                defaultChecked={breed.value === defaultBreed}
                required
                className="h-4 w-4 shrink-0 accent-orange-500"
              />
              {breed.label}
            </label>
          ))}
        </div>
        {renderError('breed')}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${id}-name`}>
            Your name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            {...errorProps('name')}
          />
          {renderError('name')}
        </div>
        <div>
          <label className={labelClass} htmlFor={`${id}-email`}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            {...errorProps('email')}
          />
          {renderError('email')}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor={`${id}-phone`}>
          Phone (optional)
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          className={inputClass}
          {...errorProps('phone')}
        />
        {renderError('phone')}
      </div>

      <div>
        <label className={labelClass} htmlFor={`${id}-note`}>
          What are you looking for? (optional)
        </label>
        <textarea
          id={`${id}-note`}
          name="note"
          rows={3}
          maxLength={WAITLIST_NOTE_MAX_LENGTH}
          placeholder="Male or female, color, or when you'd like a puppy"
          className={`${inputClass} resize-none`}
          {...errorProps('note')}
        />
        {renderError('note')}
      </div>

      <input type="hidden" name="visitSource" value={visitSource} />

      {state.status === 'error' && state.message ? (
        <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-4 font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:from-orange-400 hover:to-orange-500 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? 'Sending...' : 'Join the Waitlist'}
      </button>

      <p className="text-center text-xs text-slate-400">
        By submitting, you agree that we may contact you about the waitlist. See our{' '}
        <Link href="/privacy" className="underline hover:text-slate-200">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
