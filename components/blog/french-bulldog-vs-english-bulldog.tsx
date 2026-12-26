import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, PawPrint, ShieldCheck, Sofa } from 'lucide-react';
import { JsonLd } from '@/components/json-ld';
import { getFaqSchema } from '@/lib/seo/structured-data';
import { BulldogPersonalityQuiz } from './bulldog-personality-quiz';

const comparisonRows = [
  {
    label: 'Adult weight',
    french: '16 to 28 lb. Compact enough to lift into the car or carry up stairs.',
    english: '40 to 55+ lb of solid muscle. Low, wide, and strong on a leash.',
  },
  {
    label: 'Typical lifespan',
    french: 'About 10 to 12 years with healthy weight and regular vet care.',
    english: 'About 8 to 10 years with healthy weight and regular vet care.',
  },
  {
    label: 'Energy level',
    french: 'Playful bursts well into adulthood. Curious, bouncy, and eager to join everything.',
    english: 'Short bursts of play followed by long, serious naps on the sofa.',
  },
  {
    label: 'Drooling',
    french: 'Minimal drool for most Frenchies.',
    english: 'Heavy drool, especially after drinking or around food. Keep a towel handy.',
  },
  {
    label: 'Snoring and breathing',
    french: 'Flat-faced breed. Snores and needs air conditioning in warm, humid weather.',
    english: 'Flat-faced breed. Louder snoring and lower tolerance for heat and humidity.',
  },
  {
    label: 'Shedding and wrinkles',
    french:
      'Short coat that still sheds year-round. Wipe facial folds and the tail pocket regularly.',
    english: 'Sheds year-round. Deeper facial wrinkles need regular wiping and drying.',
  },
  {
    label: 'Alone time',
    french: 'A true velcro dog. Can get anxious if left alone for long workdays.',
    english: 'More independent. Loyal, yet happy to nap in another room while you work.',
  },
  {
    label: 'Communication',
    french: 'Bat ears, expressive eyebrows, squeaks, and funny vocal reactions.',
    english: 'Quieter overall, speaking mostly through stubborn stares and heavy leans.',
  },
  {
    label: 'Home fit',
    french: 'Great for apartments, travel, and families home often who want a lively shadow.',
    english: 'Great for calm households wanting a gentle, steady sofa companion.',
  },
];

const ownerTakeaways = [
  {
    title: 'Following you everywhere vs. solo naps',
    body: 'Frenchies follow you from the couch to the bathroom and hate missing out. If your household is gone nine hours a day, a Frenchie can get lonely fast. English Bulldogs love being close too, yet they are much more content to sleep in the next room while you finish your day.',
  },
  {
    title: 'Hair and water bowls',
    body: 'Short coats trick first-time buyers into thinking neither breed makes a mess. Both shed moderately all year, and English Bulldogs are famous for dripping water across the kitchen floor after every drink. Keeping a soft towel by the bowl becomes second nature.',
  },
  {
    title: 'Lifting and leash strength',
    body: 'You can scoop a 22-pound Frenchie onto a vet table or into an SUV with one motion. A 50-pound English Bulldog who decides a walk is over can plant all four feet like an anchor.',
  },
];

const faqItems = [
  {
    question: 'Which drools less: a French Bulldog or an English Bulldog?',
    answer:
      'French Bulldogs drool much less. English Bulldogs have heavier jowls and often drip water or drool after drinking, eating, or sniffing dinner.',
  },
  {
    question: 'Do French Bulldogs or English Bulldogs shed?',
    answer:
      'Yes. Both breeds shed moderately all year even though their coats are short. Weekly brushing cuts down loose hair on the sofa, and both breeds need their facial wrinkles wiped clean and dry.',
  },
  {
    question: 'Which breed is better for an apartment or smaller home?',
    answer:
      'Both do well indoors because neither breed needs long outdoor runs. French Bulldogs are easier in apartments with stairs since they weigh about 16 to 28 pounds, compared to 40 to 55+ pounds for an English Bulldog.',
  },
  {
    question: 'Are French Bulldogs more energetic than English Bulldogs?',
    answer:
      'Usually, yes. French Bulldogs keep a playful, bouncy streak well into adulthood, while most English Bulldogs prefer short bursts of play and long naps.',
  },
];

const faqSchema = getFaqSchema(faqItems);

export function FrenchBulldogVsEnglishBulldog() {
  return (
    <article className="prose prose-invert max-w-none font-sans text-slate-300">
      <JsonLd id="faq-french-bulldog-vs-english-bulldog" data={faqSchema} />
      <div className="space-y-6">
        <p className="text-xl font-medium leading-relaxed text-slate-200">
          So, you decided you need a bulldog. Excellent choice. The only real question is which
          bulldog feels most at home with your family: a French Bulldog or an English Bulldog?
        </p>
        <p className="leading-relaxed">
          We could begin with size, exercise, and all the responsible grown-up details. We will get
          to those. First, let&rsquo;s answer the more entertaining question: are you a French
          Bulldog person or an English Bulldog person?
        </p>
      </div>

      <BulldogPersonalityQuiz />

      <section className="mt-14 space-y-6">
        <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
          Life With a French Bulldog
        </h2>
        <p className="leading-relaxed">
          A Frenchie does not simply live in your home. A Frenchie moves into your life. You go to
          the kitchen? Frenchie. You sit down to work? Frenchie. You move six feet to another chair?
          Congratulations&mdash;both of you have relocated.
        </p>
        <p className="leading-relaxed">
          French Bulldogs are often part clown, part child, and unquestionably best friend, with
          enough charisma for a dog three times their size. Young Frenchies can be little tornadoes.
          Many become calmer as they mature, but the comedy, curiosity, and expressive faces tend to
          remain. Sometimes one raised eyebrow is enough.
        </p>
        <div className="rounded-2xl border border-sky-400/20 bg-sky-400/5 p-6">
          <div className="flex items-start gap-4">
            <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-sky-300" aria-hidden="true" />
            <p className="m-0 text-sm leading-relaxed text-slate-200">
              A Frenchie can sound like a baby, an elderly gentleman filing a complaint, a squeaky
              door, or a tiny dinosaur. Spend enough time with one and eventually you will say,
              &ldquo;This dog is going to start talking.&rdquo;
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
          Life With an English Bulldog
        </h2>
        <p className="leading-relaxed">
          An English Bulldog has a wonderful way of reminding you that not everything needs to be
          done at full speed. A walk can simply be a walk. You can enjoy the weather, stop for a
          minute, and sit outside afterward. Beside you is a broad, wrinkled, wonderfully solid
          companion who seems satisfied that you are both exactly where you should be.
        </p>
        <p className="leading-relaxed">
          Underneath all that muscle is an almost ridiculous amount of tenderness. English Bulldogs
          lean against you, rest that enormous head on your leg, and follow you from room to room
          while pretending it has absolutely nothing to do with you. Their presence can make the
          whole room feel calmer.
        </p>

        <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6">
          <div className="flex items-start gap-4">
            <PawPrint className="mt-1 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <div>
              <h3 className="mb-2 mt-0 text-base font-bold text-white">
                Then Someone Rolls the Ball
              </h3>
              <p className="m-0 text-sm leading-relaxed text-slate-200">
                The peaceful bear cub can suddenly become a bulldog-shaped projectile. Some English
                Bulldogs form a special relationship with one particular toy: they bring it to you
                to throw, refuse to release it, and begin negotiations. Once an agreement is
                reached, they chase it as though generations of family honor depend on the result.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
          What Kind of Comedy Do You Prefer?
        </h2>
        <div className="not-prose grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-sky-400/20 bg-sky-400/5 p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-sky-300">
              French Bulldog
            </p>
            <p className="m-0 leading-relaxed text-slate-200">
              Someone who knows exactly how funny they are and keeps performing because you laughed
              once.
            </p>
          </div>
          <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-amber-300">
              English Bulldog
            </p>
            <p className="m-0 leading-relaxed text-slate-200">
              Someone who bumps into a chair, looks offended by the chair, and walks away as though
              nothing happened.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
          French Bulldog vs. English Bulldog: Quick Comparison
        </h2>
        <p className="leading-relaxed">
          Personality matters, but so does daily life. These are broad tendencies rather than rules:
          individual temperament, age, health, socialization, and training can make a major
          difference.
        </p>

        <div className="not-prose overflow-hidden rounded-2xl border border-slate-800">
          <div className="hidden grid-cols-[0.8fr_1.1fr_1.1fr] gap-px bg-slate-800 md:grid">
            <div className="bg-[#111827] p-4 text-xs font-bold uppercase tracking-wider text-slate-400">
              Consideration
            </div>
            <div className="bg-[#111827] p-4 text-xs font-bold uppercase tracking-wider text-sky-300">
              French Bulldog
            </div>
            <div className="bg-[#111827] p-4 text-xs font-bold uppercase tracking-wider text-amber-300">
              English Bulldog
            </div>
          </div>
          {comparisonRows.map((row) => (
            <div
              key={row.label}
              className="grid gap-px border-t border-slate-800 bg-slate-800 first:border-t-0 md:grid-cols-[0.8fr_1.1fr_1.1fr]"
            >
              <div className="bg-[#151c2b] p-4 font-semibold text-white">{row.label}</div>
              <div className="bg-[#111827] p-4 text-sm leading-relaxed text-slate-300">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-sky-300 md:hidden">
                  French Bulldog
                </span>
                {row.french}
              </div>
              <div className="bg-[#111827] p-4 text-sm leading-relaxed text-slate-300">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-amber-300 md:hidden">
                  English Bulldog
                </span>
                {row.english}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
          What Owners Who Have Lived With Both Say
        </h2>
        <p className="leading-relaxed">
          Talk to families who have owned both breeds, and three everyday differences come up right
          away:
        </p>
        <div className="not-prose space-y-4">
          {ownerTakeaways.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-[#151c2b]/60 p-5"
            >
              <h3 className="mb-2 text-base font-bold text-white">{item.title}</h3>
              <p className="m-0 text-sm leading-relaxed text-slate-300">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="leading-relaxed">
          We raise both breeds indoors near Falkville, Alabama. Because both are flat-faced,
          families across{' '}
          <Link
            href="/locations/huntsville-al"
            className="font-medium text-white underline transition-colors hover:text-[#ff6b00]"
          >
            North Alabama and the Huntsville area
          </Link>{' '}
          need steady air conditioning and short potty breaks during humid summer afternoons.
        </p>
      </section>

      <section className="mt-14 space-y-6">
        <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
          The Responsible Part Before You Choose
        </h2>
        <p className="leading-relaxed">
          Both are brachycephalic breeds, so neither is a match for long-distance running or
          extended activity in hot weather. Both need careful weight management, routine skin and
          wrinkle care, appropriate exercise, and access to veterinary care. English Bulldogs are
          generally larger and heavier; French Bulldogs are more compact, but compact does not mean
          low-maintenance.
        </p>

        <div className="not-prose grid gap-4 md:grid-cols-2">
          {[
            'Meet the breeder and ask about the temperament of both parents.',
            'Review breed-appropriate health testing and the puppy’s veterinary records.',
            'Be honest about your schedule, climate, activity level, and budget for lifelong care.',
            'Choose the individual puppy whose energy and confidence fit your household.',
          ].map((item) => (
            <div
              key={item}
              className="flex gap-3 rounded-xl border border-slate-800 bg-[#151c2b]/60 p-4"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6b00]" aria-hidden="true" />
              <p className="m-0 text-sm leading-relaxed text-slate-200">{item}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border-l-4 border-[#ff6b00] bg-[#151c2b]/70 p-6 md:p-8">
          <div className="flex items-start gap-4">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#ff6b00]" aria-hidden="true" />
            <p className="m-0 text-sm leading-relaxed text-slate-200">
              Before making a decision, read our{' '}
              <Link
                href="/blog/choose-healthy-bulldog-puppy-health-tests"
                className="font-medium text-white underline transition-colors hover:text-[#ff6b00]"
              >
                guide to choosing a healthy Bulldog puppy
              </Link>{' '}
              and the{' '}
              <Link
                href="/blog/ultimate-guide-for-new-bulldog-owners"
                className="font-medium text-white underline transition-colors hover:text-[#ff6b00]"
              >
                essential new-owner guide
              </Link>
              . They cover the practical questions behind the personality match.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
          Which Bulldog Is Better for Your Family?
        </h2>
        <p className="leading-relaxed">
          Neither breed is simply better. The better question is: which personality feels more like
          home? If you want an expressive little shadow who joins every conversation, a French
          Bulldog may be your match. If you want a strong, gentle companion whose presence makes the
          room feel calmer, an English Bulldog may be the answer.
        </p>
        <p className="leading-relaxed">
          The Frenchie asks, &ldquo;What are we doing? I&rsquo;m coming too.&rdquo; The English
          Bulldog asks, &ldquo;Whatever we&rsquo;re doing, can we do it somewhere
          comfortable?&rdquo; One makes an ordinary Tuesday feel like a production. The other makes
          an ordinary Sunday morning feel like exactly enough.
        </p>
        <p className="leading-relaxed">
          And if both descriptions sound perfect, your biggest question may eventually be where to
          put the bigger sofa.
        </p>
      </section>

      <section className="mt-14 space-y-6">
        <h2 className="border-b border-slate-800 pb-3 text-2xl font-bold text-white md:text-3xl">
          Frequently Asked Questions
        </h2>
        <div className="not-prose space-y-4">
          {faqItems.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl border border-slate-800 bg-[#151c2b]/60 p-6"
            >
              <h3 className="mb-2 text-lg font-bold text-white">{item.question}</h3>
              <p className="m-0 text-sm leading-relaxed text-slate-300">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="not-prose my-12 overflow-hidden rounded-3xl border border-[#ff6b00]/25 bg-gradient-to-r from-[#1b2435] to-[#151c2b] p-7 md:p-9">
        <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ff6b00]/10 text-[#ff6b00]">
              <Sofa className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="mb-2 text-xl font-bold text-white">Ready to Meet Your Match?</h2>
              <p className="m-0 max-w-xl text-sm leading-relaxed text-slate-300">
                Meet our available French and English Bulldog puppies, then contact us to talk about
                temperament, family fit, health records, and the next steps.
              </p>
            </div>
          </div>
          <Link
            href="/puppies"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff6b00] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#e66000]"
          >
            View available puppies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mb-0 mt-5 text-sm text-slate-400">
          Have questions first? Read our{' '}
          <Link href="/faq" className="text-white underline hover:text-[#ff6b00]">
            puppy FAQ
          </Link>{' '}
          or{' '}
          <Link href="/contact" className="text-white underline hover:text-[#ff6b00]">
            contact Exotic Bulldog Legacy
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
