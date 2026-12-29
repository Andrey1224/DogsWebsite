import Link from 'next/link';

import { formatPriceRange, PRICE_DISCLAIMER, PRICE_RANGES } from '@/lib/config/prices';

export function PriceRanges() {
  return (
    <section
      id="prices"
      aria-labelledby="prices-heading"
      className="mt-16 scroll-mt-52 rounded-3xl border border-slate-800 bg-[#0f1629] p-5 sm:p-8"
    >
      <h2 id="prices-heading" className="text-2xl font-bold text-white md:text-3xl">
        How Much Do Our Puppies Cost?
      </h2>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-400 md:text-base">
        The price depends on the breed, the puppy, and the type of AKC registration.
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800">
        <table className="w-full text-left text-sm md:text-base">
          <thead className="bg-[#151c2b] align-bottom text-white">
            <tr>
              <th scope="col" className="px-2 py-3 sm:p-4">
                Breed
              </th>
              <th scope="col" className="px-2 py-3 sm:p-4">
                Pet home
                <span className="block text-xs font-normal text-slate-400">Limited AKC</span>
              </th>
              <th scope="col" className="px-2 py-3 sm:p-4">
                Breeding rights
                <span className="block text-xs font-normal text-slate-400">Full AKC</span>
              </th>
            </tr>
          </thead>
          <tbody className="text-slate-300">
            {Object.values(PRICE_RANGES).map((row) => (
              <tr key={row.breed} className="border-t border-slate-800">
                <th scope="row" className="px-2 py-3 font-semibold text-white sm:p-4">
                  {row.breed}
                </th>
                <td className="px-2 py-3 sm:p-4">{formatPriceRange(row.pet)}</td>
                <td className="px-2 py-3 sm:p-4">{formatPriceRange(row.breeding)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-slate-400">{PRICE_DISCLAIMER}</p>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-400 md:text-base">
        All our puppies are AKC registered. Choose Limited registration if you want a family pet.
        Full registration is for families who plan to breed their dog and register the litters.{' '}
        <Link href="/contact" className="text-orange-400! hover:underline">
          Ask us about a puppy&apos;s price
        </Link>
        , and we&apos;ll confirm it before you sign a contract.
      </p>
    </section>
  );
}
