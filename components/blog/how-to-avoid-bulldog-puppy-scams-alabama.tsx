import Link from 'next/link';
import type { ReactNode } from 'react';

import { JsonLd } from '@/components/json-ld';
import { getFaqSchema } from '@/lib/seo/structured-data';

const quickChecks = [
  'See the puppy on a live video call or in person.',
  'Search for the listing photos with Google Lens.',
  'Look up the seller’s page history and outside reviews.',
  'Get a written contract before you pay a deposit.',
];

const comparison = [
  {
    check: 'Proof of the puppy',
    breeder: 'Shows you the puppy on a live call or at a visit',
    scammer: 'Sends only saved clips and always has a reason to skip the call',
  },
  {
    check: 'Location',
    breeder: 'Names the town and arranges visits by appointment',
    scammer: 'Refuses every visit or pickup',
  },
  {
    check: 'Delivery',
    breeder: 'Agrees on the plan and the cost with you in advance',
    scammer: 'Asks for new fees after you’ve paid',
  },
  {
    check: 'Payment',
    breeder: 'Gives you a contract and a receipt',
    scammer: 'Insists on one hard-to-reverse method and rushes you',
  },
  {
    check: 'Questions for you',
    breeder: 'Asks about your home, schedule, and other pets',
    scammer: 'Asks only when you can pay',
  },
];

const faqItems = [
  {
    question: 'Can a bulldog puppy get stuck at an airport until I pay for a crate?',
    answer:
      'Treat that message as a scam. Alaska Airlines doesn’t accept bulldogs as cargo, and Delta ships pets as cargo only for some military and State Department families. Rules at other airlines vary. Don’t pay. Find the airline’s phone number on its official website and call to check the story.',
  },
  {
    question: 'How can I tell if a breeder’s Facebook page is fake?',
    answer:
      'Open the page’s transparency section and check when it was created and whether its name has changed. A new page that claims years of history deserves a closer look. Then ask for a live video call, because a copied page can’t show you the puppy.',
  },
  {
    question: 'Is it a bad sign if a breeder doesn’t list a street address online?',
    answer:
      'Not by itself. Many small breeders raise puppies in their own homes and keep the address private. Be careful if the seller also refuses a live video call and every kind of visit.',
  },
  {
    question: 'What is the safest way to pay for a puppy?',
    answer:
      'See the puppy live and read the contract first. A credit card may give you a way to dispute a charge. Payments through an app are hard to get back, so use one only with someone you’ve verified, and always ask for a receipt.',
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14 space-y-6">
      <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 text-xl font-bold text-white">{children}</h3>;
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#ff6b00]! underline hover:text-white!"
    >
      {children}
    </a>
  );
}

function InternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-[#ff6b00]! underline hover:text-white!">
      {children}
    </Link>
  );
}

export function HowToAvoidBulldogPuppyScamsAlabama() {
  return (
    <article className="max-w-none font-sans leading-relaxed text-slate-300">
      <JsonLd id="faq-how-to-avoid-bulldog-puppy-scams-alabama" data={getFaqSchema(faqItems)} />

      <div className="rounded-2xl border border-[#ff6b00]/25 bg-[#151c2b] p-6 md:p-8">
        <h2 className="text-xl font-bold text-white">Before You Send Money</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-[#ff6b00]">
          {quickChecks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ol>
        <p className="mt-4">If the seller refuses to show you the puppy live, stop there.</p>
      </div>

      <div className="mt-10 space-y-6">
        <p className="text-xl leading-relaxed text-slate-200">
          Scammers have used photos of our puppies under other names. Someone even copied our page
          and pretended to be us.
        </p>
        <p>
          We raise French and English Bulldogs at home near Falkville, Alabama. We wrote this guide
          to help you check any breeder, including us.
        </p>
        <p>
          The Better Business Bureau received 2,278 reports of pet scams in 2024 and another 1,632
          from January through September 2025. Half of the people who lost money in 2025 lost $600
          or more. You can read the details in the{' '}
          <ExternalLink href="https://www.bbb.org/all/scamstudies/puppy-scams/2025-study-update-puppy-scams">
            BBB puppy scam study
          </ExternalLink>
          .
        </p>
      </div>

      <Section title="Four Common Bulldog Puppy Scams">
        <SubHeading>1. The Copied Breeder Page</SubHeading>
        <p>
          A scammer takes photos, videos, and reviews from a real breeder and posts them on a new
          page. Some use AI images of puppies that don&apos;t exist. A saved photo or clip
          doesn&apos;t prove that the seller has the puppy, so ask to see it live.
        </p>

        <SubHeading>2. The Facebook Group That Vouches for the Seller</SubHeading>
        <p>
          You ask about puppies in a breed or rehoming group, and several members recommend the same
          person. Those accounts may belong to the scammer. Check the seller yourself, even when the
          comments sound friendly.
        </p>

        <SubHeading>3. The Puppy Stuck at the Airport</SubHeading>
        <p>
          You pay a deposit. On delivery day, a &ldquo;shipping company&rdquo; says your puppy
          can&apos;t fly until you pay for a special crate, insurance, or a permit. It promises to
          refund the money later, and then it asks for more.
        </p>
        <p>
          Bulldogs make this story easy to check.{' '}
          <ExternalLink href="https://www.alaskacargo.com/petconnect/restrictions">
            Alaska Airlines
          </ExternalLink>{' '}
          doesn&apos;t accept short-nosed dogs, including bulldogs, as cargo.{' '}
          <ExternalLink href="https://www.delta.com/us/en/pet-travel/shipping-your-pet">
            Delta
          </ExternalLink>{' '}
          ships pets as cargo only for some military and State Department families. Rules at other
          airlines vary. Find the airline&apos;s number on its official website and call before you
          pay anyone.
        </p>
        <p>
          A small puppy can often fly in the cabin with a person. When we deliver by air, we fly
          with the puppy ourselves.
        </p>

        <SubHeading>4. The Price That&apos;s Far Too Low</SubHeading>
        <p>
          Bulldog litters need a lot of veterinary care, and many are born by C-section. Prices vary
          between breeders, and a lower price doesn&apos;t prove a scam. But a purebred puppy
          offered for a few hundred dollars with free shipping is a common way to draw you in before
          the extra fees start.
        </p>
      </Section>

      <Section title="How to Check a Breeder">
        <SubHeading>Ask for a Live Video Call</SubHeading>
        <p>
          Ask the breeder to show the puppy moving and hold up a note with your name and
          today&apos;s date. If the puppy&apos;s mother is there, ask to see her too. Video can be
          faked, so visit in person if you can.
        </p>

        <SubHeading>Search for the Photos</SubHeading>
        <p>
          Upload a puppy photo or a frame from a video to Google Lens. If the same puppy appears
          under another kennel&apos;s name, ask both sellers about it. The page you found first may
          be the copy.
        </p>

        <SubHeading>Check the Facebook Page</SubHeading>
        <p>
          Open the page&apos;s About section and look for Page Transparency. You can see when the
          page was created and whether its name has changed. Some pages also show which countries
          their managers are in.
        </p>

        <SubHeading>Read Reviews in More Than One Place</SubHeading>
        <p>
          Anyone can copy reviews to a website. Look for the kennel on Google Maps, and read the
          owner&apos;s replies. Then search the name, phone number, and email on{' '}
          <ExternalLink href="https://www.bbb.org/scamtracker">BBB Scam Tracker</ExternalLink>.
        </p>

        <SubHeading>Slow Down Before You Pay</SubHeading>
        <p>
          Read the contract, ask for a receipt, and keep both. Pay by credit card when you can.
          Payments through an app are hard to get back, but a seller who accepts one isn&apos;t
          automatically a scammer. The{' '}
          <ExternalLink href="https://consumer.ftc.gov/consumer-alerts/2026/07/way-spot-scams-how-someone-asks-you-pay">
            FTC&apos;s warning sign
          </ExternalLink>{' '}
          is someone who says you can pay only one way, such as an app, a gift card, a wire
          transfer, or cryptocurrency.
        </p>
      </Section>

      <Section title="What a Breeder Does and What a Scammer Does">
        <div
          className="overflow-x-auto rounded-2xl border border-slate-800"
          role="region"
          aria-label="Breeder and scammer comparison"
          tabIndex={0}
        >
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-[#151c2b] text-white">
              <tr>
                <th scope="col" className="p-4">
                  What to check
                </th>
                <th scope="col" className="p-4">
                  Real breeder
                </th>
                <th scope="col" className="p-4">
                  Scammer
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.check} className="border-t border-slate-800 align-top">
                  <th scope="row" className="p-4 font-semibold text-white">
                    {row.check}
                  </th>
                  <td className="p-4">{row.breeder}</td>
                  <td className="p-4">{row.scammer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Many small breeders keep their street address off the internet because they live there. We
          do too. That&apos;s normal when the breeder will meet you on video and arrange a visit.
        </p>
      </Section>

      <Section title="If You Already Paid">
        <p>
          Don&apos;t send more money. Contact your bank, card company, or payment app right away,
          and ask if it can reverse the payment. Save the messages, phone numbers, and receipts.
          Then report the scam to:
        </p>
        <ul className="list-disc space-y-2 pl-6 marker:text-[#ff6b00]">
          <li>
            <ExternalLink href="https://www.alabamaag.gov">
              the Alabama Attorney General&apos;s Office
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://reportfraud.ftc.gov">
              the Federal Trade Commission
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://www.bbb.org/scamtracker">BBB Scam Tracker</ExternalLink>
          </li>
          <li>your local police or sheriff</li>
        </ul>
        <p>
          Watch for a second scam. Someone may offer to recover your money for a fee. The FTC says
          never to pay upfront for help with a refund.
        </p>
      </Section>

      <Section title="How You Can Check Us">
        <p>
          <InternalLink href="/contact">Contact us</InternalLink> to schedule a video call, and ask
          for the note with your name and today&apos;s date. You can also visit us near Falkville by
          appointment. If you&apos;re driving from North Alabama, see our{' '}
          <InternalLink href="/locations/huntsville-al">Huntsville area page</InternalLink>.
        </p>
        <p>
          Read <InternalLink href="/reviews">reviews from our puppy families</InternalLink> here and
          on Google. When you choose a puppy, you&apos;ll sign a contract before you pay a deposit.
          Our <InternalLink href="/terms">deposit terms</InternalLink> explain what happens next.
        </p>
        <p>
          Once you trust the seller, ask about the puppy&apos;s health. Our{' '}
          <InternalLink href="/blog/choose-healthy-bulldog-puppy-health-tests">
            guide to choosing a healthy bulldog puppy
          </InternalLink>{' '}
          lists the questions to ask. You can also{' '}
          <InternalLink href="/puppies">see our current puppies</InternalLink>.
        </p>
      </Section>

      <Section title="Frequently Asked Questions">
        <div className="space-y-4">
          {faqItems.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl border border-slate-800 bg-[#151c2b]/60 p-6"
            >
              <h3 className="mb-2 text-lg font-bold text-white">{item.question}</h3>
              <p className="text-sm">{item.answer}</p>
            </div>
          ))}
        </div>
      </Section>
    </article>
  );
}
