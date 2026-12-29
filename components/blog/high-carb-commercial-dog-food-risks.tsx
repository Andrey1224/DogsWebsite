import { ExternalLink, InternalLink, Section, SubHeading } from '@/components/blog/article-parts';
import { JsonLd } from '@/components/json-ld';
import { getFaqSchema } from '@/lib/seo/structured-data';

const labelExample = [
  { nutrient: 'Protein', dry: '26%', canned: '9%' },
  { nutrient: 'Fat', dry: '14%', canned: '6%' },
  { nutrient: 'Fiber', dry: '4%', canned: '1%' },
  { nutrient: 'Moisture', dry: '10%', canned: '78%' },
  { nutrient: 'Ash (minerals)', dry: '7%', canned: '2%' },
  { nutrient: 'Carbs (what’s left)', dry: '39%', canned: '4%' },
  { nutrient: 'Carbs without the water', dry: '43%', canned: '18%' },
];

const faqItems = [
  {
    question: 'Are carbohydrates bad for every dog?',
    answer:
      'No. Healthy dogs digest cooked starch well. Healthy adult dogs don’t strictly need carbs, but a complete and balanced food can include them. If your dog has a health condition, ask your vet how much is right.',
  },
  {
    question: 'What are common carbohydrate sources in dog food?',
    answer:
      'Rice, corn, wheat, barley, oats, potatoes, sweet potatoes, peas, and lentils. Grain-free food usually has carbs too, often from potatoes, peas, or lentils.',
  },
  {
    question: 'Is grain-free dog food low in carbs?',
    answer:
      'Not always. Many grain-free foods replace grains with potatoes, peas, or lentils. Estimate the carbs from the label before you compare two foods.',
  },
  {
    question: 'Can carbs cause itching in bulldogs?',
    answer:
      'A dog can be allergic to almost any ingredient, including wheat or soy. The most common food allergens are proteins such as beef, dairy, and chicken. Itching has many causes, so see your vet before you change the food.',
  },
];

export function HighCarbCommercialDogFoodRisks() {
  return (
    <article className="max-w-none font-sans leading-relaxed text-slate-300">
      <JsonLd id="faq-high-carb-commercial-dog-food-risks" data={getFaqSchema(faqItems)} />

      <div className="space-y-6">
        <p className="text-xl leading-relaxed text-slate-200">
          Carbs aren&apos;t bad for most healthy dogs. Dogs digest cooked starch well, and a
          complete and balanced food can include it. A high-carb food can still be a poor choice if
          your dog eats too many calories, is allergic to an ingredient, or has a condition that
          needs a special diet.
        </p>
        <p>
          We raise our bulldog puppies on a natural diet. That&apos;s our choice, and many healthy
          dogs eat kibble. This guide will help you read the label on any food.
        </p>
      </div>

      <Section title="Do Dogs Need Carbs?">
        <p>
          Healthy adult dogs that aren&apos;t pregnant or nursing don&apos;t strictly need carbs,
          says the{' '}
          <ExternalLink href="https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/nutritional-requirements-of-small-animals">
            Merck Veterinary Manual
          </ExternalLink>
          . Carbs can become important when a dog needs more energy, such as during growth,
          pregnancy, or nursing. The manual also says dogs digest more than 90% of properly cooked
          starch.
        </p>
        <p>
          Dogs differ from wolves here. A{' '}
          <ExternalLink href="https://pubmed.ncbi.nlm.nih.gov/23354050/">
            2013 genetic study
          </ExternalLink>{' '}
          found that dogs digest starch better, a change linked to living with people.
        </p>
        <p>
          When dogs can choose, they pick fewer carbs than most kibble has. In{' '}
          <ExternalLink href="https://pubmed.ncbi.nlm.nih.gov/23243377/">
            another 2013 study
          </ExternalLink>
          , adult dogs of five breeds got about 30% of their calories from protein, 63% from fat,
          and 7% from carbs. That shows what dogs like to eat. It doesn&apos;t show which diet keeps
          them healthy longest.
        </p>
      </Section>

      <Section title="When a High-Carb Food Can Be a Problem">
        <SubHeading>Your Dog Is Gaining Weight</SubHeading>
        <p>
          Dogs gain weight when they eat more calories than they use, and those calories can come
          from carbs, fat, or protein. Extra weight makes it harder for a bulldog to breathe, move,
          and stay cool. Measure each meal, count the treats, and ask your vet what your dog should
          weigh.
        </p>

        <SubHeading>Your Dog Has a Food Allergy</SubHeading>
        <p>
          Itchy skin, paws, or ears can be a sign of a food allergy. So can vomiting or diarrhea.{' '}
          <ExternalLink href="https://vcahospitals.com/know-your-pet/food-allergies-in-dogs">
            VCA Animal Hospitals
          </ExternalLink>{' '}
          says the most common allergens are proteins, especially dairy, beef, and chicken. Soy and
          wheat gluten can cause allergies too.
        </p>
        <p>
          To find the cause, your vet may suggest a special diet for 8 to 12 weeks. During that
          time, your dog can&apos;t have any other food or treats. Switching brands on your own
          rarely gives you a clear answer.
        </p>

        <SubHeading>Your Dog Has a Medical Condition</SubHeading>
        <p>
          Dogs with diabetes, pancreatitis, or kidney disease may need a specific diet. A low-carb
          food is often higher in fat or protein, which can be wrong for some of these dogs. Talk to
          your vet before you switch.
        </p>
      </Section>

      <Section title="How to Estimate Carbs From the Label">
        <p>
          Dog food labels usually don&apos;t list carbs, but you can estimate them. Start with 100
          and subtract the protein, fat, fiber, moisture, and ash. If the label doesn&apos;t list
          ash, ask the company or use about 7% for dry food and 2% for canned.
        </p>
        <p>
          Canned food is mostly water, so its carbs look lower than they are. To compare it with
          kibble, divide the carbs by everything except the water. For the dry food below,
          that&apos;s 39 ÷ 90, or about 43%.
        </p>
        <div
          className="overflow-x-auto rounded-2xl border border-slate-800"
          role="region"
          aria-label="Example of estimating carbs from a label"
          tabIndex={0}
        >
          <table className="w-full text-left text-sm">
            <caption className="p-4 text-left text-slate-400">
              Example numbers, not a real brand
            </caption>
            <thead className="bg-[#151c2b] text-white">
              <tr>
                <th scope="col" className="p-4">
                  On the label
                </th>
                <th scope="col" className="p-4">
                  Dry food
                </th>
                <th scope="col" className="p-4">
                  Canned food
                </th>
              </tr>
            </thead>
            <tbody>
              {labelExample.map((row) => (
                <tr key={row.nutrient} className="border-t border-slate-800">
                  <th scope="row" className="p-4 font-semibold text-white">
                    {row.nutrient}
                  </th>
                  <td className="p-4">{row.dry}</td>
                  <td className="p-4">{row.canned}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Labels show the minimum protein and fat and the maximum fiber and moisture, so your result
          is a rough estimate. The company can give you the typical amounts.
        </p>
      </Section>

      <Section title="What to Check Before You Buy">
        <ul className="list-disc space-y-3 pl-6 marker:text-[#ff6b00]">
          <li>
            Look for the words{' '}
            <ExternalLink href="https://www.fda.gov/animal-veterinary/animal-health-literacy/complete-and-balanced-pet-food">
              &ldquo;complete and balanced&rdquo;
            </ExternalLink>
            . They mean the food is made to be your dog&apos;s whole diet.
          </li>
          <li>
            Check the life stage. A puppy needs food made for growth, and a food for adult
            maintenance isn&apos;t enough.
          </li>
          <li>Compare calories per cup, because two foods can differ a lot.</li>
          <li>
            Don&apos;t choose grain-free just to cut carbs. The FDA has received reports of a heart
            disease called DCM in dogs on both grain-free and grain-containing foods. Many of those
            foods had peas, lentils, or other legumes high on the ingredient list. The{' '}
            <ExternalLink href="https://www.fda.gov/animal-veterinary/animal-health-literacy/questions-answers-fdas-work-potential-causes-non-hereditary-dcm-dogs">
              FDA doesn&apos;t know the exact connection yet
            </ExternalLink>
            .
          </li>
        </ul>
        <p>
          If you decide to change foods, mix the new food in over a week or so and watch your
          dog&apos;s stool, skin, and energy. You can also{' '}
          <InternalLink href="/blog/dry-food-vs-raw-diet-bulldogs">
            compare raw food and kibble for bulldogs
          </InternalLink>
          .
        </p>
      </Section>

      <Section title="When to Call Your Vet">
        <p>
          Call if your dog keeps scratching, vomits, has loose stools for more than a day or two, or
          gains or loses weight without a reason. Bring a photo of the food label and a list of
          treats. Call sooner if a puppy won&apos;t eat, because puppies can get sick quickly.
        </p>
        <p>
          If you bring home <InternalLink href="/puppies">one of our puppies</InternalLink>,
          we&apos;ll tell you what they&apos;ve been eating and how to change it slowly. Our{' '}
          <InternalLink href="/faq">FAQ</InternalLink> covers other questions about care.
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
