import Link from 'next/link';
import type { ReactNode } from 'react';

import { JsonLd } from '@/components/json-ld';
import { getFaqSchema } from '@/lib/seo/structured-data';

const colorNames = [
  {
    name: 'Blue',
    meaning: 'A black coat that two copies of the dilute gene have turned gray.',
    ask: 'Have the parents or their relatives had hair loss or skin problems?',
  },
  {
    name: 'Chocolate or cocoa',
    meaning:
      'A brown coat. More than one gene can cause it, and cocoa has its own test. The common brown test, called the B locus, misses it.',
    ask: 'Which brown gene did the lab find?',
  },
  {
    name: 'Lilac or isabella',
    meaning:
      'A brown coat that is also dilute, so it looks pale gray-brown. Sellers use these names in different ways.',
    ask: 'Which genes are on the report?',
  },
  {
    name: 'Platinum',
    meaning:
      'A seller’s name, usually for a very pale cream dog that also has genes for dilute or brown.',
    ask: 'What do you mean by platinum, and what did the lab find?',
  },
  {
    name: 'Merle',
    meaning: 'A pattern of dark patches on a lighter coat. It can appear with many colors.',
    ask: 'Were both parents tested for merle?',
  },
  {
    name: 'Fluffy',
    meaning: 'A long coat. It describes the length of the hair, and the dog can be any color.',
    ask: 'Did the puppy get a long-hair gene from each parent?',
  },
];

const buyerQuestions = [
  'Can I see the parents’ color and health results, with each dog’s name and the lab’s name?',
  'Were both parents tested for merle?',
  'Which heart, eye, hip, and kneecap exams have the parents had?',
  'What did the vet find when examining this puppy?',
  'What does the written health guarantee cover, and for how long?',
];

const faqItems = [
  {
    question: 'What are the standard French Bulldog colors?',
    answer:
      'The French Bull Dog Club of America accepts white, cream, fawn, and combinations of those colors. It also accepts brindle, piebald, black masks, black shadings, and white markings. All other colors and patterns are disqualified in the show ring.',
  },
  {
    question: 'Can a blue or merle French Bulldog be AKC registered?',
    answer:
      'It can be. The AKC says dogs with a color that is disqualified in the show ring may still be registered. Registration doesn’t tell you whether a dog is healthy, so ask for health records too.',
  },
  {
    question: 'Are merle French Bulldogs unhealthy?',
    answer:
      'A merle coat alone doesn’t tell you that a puppy is unhealthy. The highest risk is for puppies that get the merle gene from both parents. They are more likely to have hearing and vision problems, so ask to see merle results for both parents.',
  },
  {
    question: 'Is fluffy a French Bulldog color?',
    answer:
      'No. Fluffy means the dog has long hair. A puppy needs a long-hair gene from each parent to have a fluffy coat, and two short-haired parents can both carry it.',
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

export function FrenchBulldogColorsGeneticsBuyersGuide() {
  return (
    <article className="max-w-none font-sans leading-relaxed text-slate-300">
      <JsonLd id="faq-french-bulldog-colors-genetics-buyers-guide" data={getFaqSchema(faqItems)} />

      <div className="space-y-6">
        <p className="text-xl leading-relaxed text-slate-200">
          A listing says &ldquo;lilac fluffy carrier, tests clear.&rdquo; You can fall in love with
          the photo and still have no idea what the puppy&apos;s parents were tested for.
        </p>
        <p>
          We raise French Bulldogs near Falkville, Alabama, and some of our puppies are merle. This
          guide explains the color names you&apos;ll see in listings, the health risks linked to a
          few of them, and the records to ask any breeder for, including us.
        </p>
      </div>

      <Section title="What the Color Names Mean">
        <p>
          Several genes work together to make a dog&apos;s coat. Labs test for the genes. Sellers
          choose the names, so two breeders may use the same word for different dogs.
        </p>
        <dl className="grid gap-4 md:grid-cols-2">
          {colorNames.map((color) => (
            <div
              key={color.name}
              className="rounded-2xl border border-slate-800 bg-[#151c2b]/60 p-6"
            >
              <dt className="text-lg font-bold text-white">{color.name}</dt>
              <dd className="mt-2">{color.meaning}</dd>
              <dd className="mt-3 text-sm text-slate-200">
                <span className="font-semibold text-[#ff6b00]">Ask:</span> {color.ask}
              </dd>
            </div>
          ))}
        </dl>
        <p>
          You can read how a lab describes{' '}
          <ExternalLink href="https://animalgenetics.com/dog-tests/canine-color-tests/5-DLocus/">
            dilute
          </ExternalLink>
          ,{' '}
          <ExternalLink href="https://animalgenetics.com/dog-tests/canine-color-tests/353-Cocoa/">
            cocoa
          </ExternalLink>
          , and{' '}
          <ExternalLink href="https://animalgenetics.com/dog-tests/canine-trait-tests/12-Length/">
            long hair
          </ExternalLink>{' '}
          on the Animal Genetics website.
        </p>
      </Section>

      <Section title="Standard Colors and AKC Registration">
        <p>
          The{' '}
          <ExternalLink href="https://frenchbulldogclub.org/breedstandard/">
            French Bulldog breed standard
          </ExternalLink>{' '}
          accepts white, cream, fawn, and combinations of those colors. Brindle, piebald, black
          masks, black shadings, and white markings are also accepted. Blue, liver (brown), merle,
          black and tan, and solid black are disqualified. So is a long coat.
        </p>
        <p>
          The standard is for dog shows. A disqualified dog can&apos;t win in the show ring, but the{' '}
          <ExternalLink href="https://www.akc.org/sports/conformation/resources/faq/">
            AKC says
          </ExternalLink>{' '}
          it may still be registered. If you want a show dog, choose a standard color and a short
          coat.
        </p>
        <p>
          Neither a standard color nor AKC papers show that a dog is healthy. You need health
          records for that.
        </p>
      </Section>

      <Section title="Colors With Known Health Risks">
        <SubHeading>Merle</SubHeading>
        <p>
          A puppy that gets the merle gene from both parents is called a double merle. In a{' '}
          <ExternalLink href="https://pubmed.ncbi.nlm.nih.gov/19192156/">
            study of 153 merle dogs
          </ExternalLink>{' '}
          of different breeds, 25% of double merles were deaf in one or both ears. For dogs with one
          merle gene, it was about 4%. The study summary doesn&apos;t give separate numbers for
          French Bulldogs.
        </p>
        <p>
          Some dogs carry a hidden form called cryptic merle and look solid.{' '}
          <ExternalLink href="https://animalgenetics.com/dog-tests/canine-pattern-tests/10-MLocus/">
            Animal Genetics
          </ExternalLink>{' '}
          advises breeding a merle dog only to a dog that is neither merle nor cryptic merle. You
          can&apos;t check that from a photo, so ask for both parents&apos; test results.
        </p>

        <SubHeading>Blue, Lilac, and Other Dilute Colors</SubHeading>
        <p>
          Some dilute dogs develop color dilution alopecia. They&apos;re born with a normal coat,
          and the hair starts to thin in the diluted areas before they turn one. The{' '}
          <ExternalLink href="https://www.merckvetmanual.com/integumentary-system/congenital-and-inherited-anomalies-of-the-integumentary-system/hereditary-alopecia-and-hypotrichosis-in-animals">
            Merck Veterinary Manual
          </ExternalLink>{' '}
          calls it a cosmetic condition that doesn&apos;t affect overall health, but the skin can
          become dry, scaly, or infected and need care. A color test can&apos;t tell you whether a
          dilute puppy will have it.
        </p>

        <SubHeading>Cocoa</SubHeading>
        <p>
          In a{' '}
          <ExternalLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8304396/">
            study of 34 French Bulldogs
          </ExternalLink>
          , the 10 cocoa dogs had a change in their platelets, the cells that help blood clot. None
          of them had a reported bleeding problem. The authors said more research is needed to rule
          out mild bleeding or vision effects. If your dog is cocoa, tell your vet before any
          surgery.
        </p>
      </Section>

      <Section title="Color Tests and Health Tests">
        <p>
          &ldquo;DNA tested&rdquo; can mean a color test, a health test, or both. A color test shows
          which coat genes a dog has. A DNA health test looks for genes linked to certain diseases.
          Neither one replaces an exam.
        </p>
        <p>
          For French Bulldogs used for breeding, the{' '}
          <ExternalLink href="https://www.akc.org/breeder-programs/dna/dna-resource-center/akc-dna-health/breed-specific-dna-testing-recommendations/french-bulldog-dna-tests/">
            AKC lists four recommended exams
          </ExternalLink>
          : kneecaps, hips, heart, and eyes. Ask which of these the parents have had and which they
          haven&apos;t. Our{' '}
          <InternalLink href="/blog/choose-healthy-bulldog-puppy-health-tests">
            guide to bulldog health tests
          </InternalLink>{' '}
          explains how to read DNA results.
        </p>
      </Section>

      <Section title="What to Ask Before You Choose a Color">
        <ol className="list-decimal space-y-2 pl-5 marker:text-[#ff6b00]">
          {buyerQuestions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ol>
        <p>
          Color can affect the price, and that&apos;s true for our puppies too. Be careful when a
          seller calls a color rare to rush you or explain a high price but won&apos;t show you the
          test results. Our{' '}
          <InternalLink href="/blog/how-to-avoid-bulldog-puppy-scams-alabama">
            puppy scam guide
          </InternalLink>{' '}
          covers other ways to check a seller.
        </p>
        <p>
          You can <InternalLink href="/puppies">see our current puppies</InternalLink> or{' '}
          <InternalLink href="/contact">ask us about a puppy and its parents</InternalLink>.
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
