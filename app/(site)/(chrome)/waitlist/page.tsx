import Link from 'next/link';

import { Breadcrumbs } from '@/components/breadcrumbs';
import { WaitlistForm } from '@/components/waitlist-form';
import { WAITLIST_PATH, parseWaitlistBreed } from '@/lib/inquiries/waitlist';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'French & English Bulldog Puppy Waitlist',
  description:
    'Join the free waitlist for French or English Bulldog puppies from our family-run kennel in Falkville, Alabama. We’ll contact you with news about our litters.',
  path: WAITLIST_PATH,
});

const steps = [
  {
    title: 'Tell Us What You Want',
    text: 'Choose a breed and leave your contact details. You can add a note about color, sex, or timing.',
  },
  {
    title: 'Hear From Us',
    text: 'We’ll contact you when we have news about a litter. We can’t promise dates, because every litter is different.',
  },
  {
    title: 'Choose Your Puppy',
    text: 'Meet the puppies on a video call or in person. You pay a deposit only after you choose a puppy and sign a contract.',
  },
];

export default async function WaitlistPage({
  searchParams,
}: {
  searchParams: Promise<{ breed?: string | string[] }>;
}) {
  const { breed } = await searchParams;
  const defaultBreed = parseWaitlistBreed(breed);

  return (
    <div className="min-h-screen bg-[#0B1120] pb-24 font-sans text-white">
      <div className="sr-only">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Waitlist', href: WAITLIST_PATH },
          ]}
        />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-32 md:px-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            French &amp; English Bulldog Puppy Waitlist
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Waiting for the right puppy? Tell us which breed you&apos;d like, and we&apos;ll let you
            know about our next litters. Joining is free.
          </p>

          <h2 className="mt-12 text-2xl font-bold">How the Waitlist Works</h2>
          <ol className="mt-6 space-y-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-sm font-bold text-orange-400"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-bold">{step.title}</h3>
                  <p className="mt-1 max-w-lg text-slate-400">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 max-w-xl text-sm text-slate-400">
            Joining the waitlist doesn&apos;t reserve a puppy or a place in line. Read our{' '}
            <Link href="/terms" className="text-orange-400! hover:underline">
              deposit terms
            </Link>
            , or{' '}
            <Link href="/puppies" className="text-orange-400! hover:underline">
              see our current puppies
            </Link>
            . You can also check our{' '}
            <Link href="/puppies#prices" className="text-orange-400! hover:underline">
              typical prices
            </Link>
            .
          </p>
        </div>

        <div className="self-start rounded-3xl border border-slate-700 bg-[#1E293B]/80 p-5 shadow-2xl sm:p-8">
          <WaitlistForm key={defaultBreed} defaultBreed={defaultBreed} />
        </div>
      </div>
    </div>
  );
}
