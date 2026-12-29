// FAQ data - shared between server and client components
import type { LucideIcon } from 'lucide-react';
import { CreditCard, Truck, Stethoscope, Heart, Award, MessageCircle } from 'lucide-react';

import {
  BREEDING_RIGHTS_FEE,
  formatPrice,
  formatPriceRange,
  PRICE_RANGES,
} from '@/lib/config/prices';

const { french, fluffyFrench, english } = PRICE_RANGES;

export type FaqCategory = {
  category: string;
  icon: LucideIcon;
  iconColor: string;
  items: {
    question: string;
    answer: string;
    link?: { text: string; href: string };
  }[];
};

export const faqData: FaqCategory[] = [
  {
    category: 'Reservation & Payments',
    icon: CreditCard,
    iconColor: 'text-orange-400',
    items: [
      {
        question: 'How do I place a deposit?',
        answer:
          "Start by sending us an inquiry through a puppy's detail page or our contact page. We'll schedule a video call or visit, confirm you as the buyer and confirm the puppy is still available, and send you a contract to sign. Only after your contract is signed do you place a $300 deposit (via Stripe or in person) to reserve the puppy.",
      },
      {
        question: 'Is the deposit refundable?',
        answer:
          'Deposits are non-refundable once paid, because we pause all other inquiries for that puppy, turning away other potential families. However, life happens! If your timing changes, we can transfer the deposit to another available or upcoming puppy by agreement.',
      },
      {
        question: 'How do I know the site is legitimate?',
        answer:
          "Meet us and your puppy on a video call or in person before you pay anything. You'll get a written contract to sign first, and we only take a deposit after that. Card deposits go through Stripe. Once you reserve, we send regular videos and updates until your puppy goes home.",
        link: {
          text: 'Learn how to spot a puppy scam →',
          href: '/blog/how-to-avoid-bulldog-puppy-scams-alabama',
        },
      },
      {
        question: 'What is the price range for your puppies?',
        answer: `For a pet home, our French Bulldogs are typically ${formatPriceRange(french.pet, ' to ')}, Fluffy French Bulldogs are ${formatPriceRange(fluffyFrench.pet, ' to ')}, and English Bulldogs are ${formatPriceRange(english.pet, ' to ')}. Breeding rights with Full AKC registration add ${formatPrice(BREEDING_RIGHTS_FEE)}. These are typical ranges, and individual puppy prices may vary.`,
        link: { text: 'See the price table →', href: '/puppies#prices' },
      },
      {
        question: 'Is there a price difference between French Bulldogs and English Bulldogs?',
        answer: `Yes. English Bulldogs typically start at ${formatPrice(english.pet[0])} for a pet home, and French Bulldogs start at ${formatPrice(french.pet[0])}. Fluffy French Bulldogs start at ${formatPrice(fluffyFrench.pet[0])}. We'll confirm the exact price before you sign a contract.`,
      },
      {
        question: 'What factors influence the price?',
        answer:
          'The price depends on the breed, coat type, pedigree, structure, and color. It also depends on whether you choose a pet home or breeding rights.',
      },
    ],
  },
  {
    category: 'Pickup & Delivery',
    icon: Truck,
    iconColor: 'text-blue-400',
    items: [
      {
        question: 'What are the pickup and delivery options?',
        answer:
          "You can pick up in person in Falkville, AL by appointment. We also drive puppies to families ourselves, up to about eight hours away. If you live farther, the breeder can fly with your puppy to an airport we agree on, or you can fly to the airport nearest us and we'll meet you there.",
      },
      {
        question: 'Can we visit before reserving?',
        answer:
          'Yes! Kennel visits are available by appointment once you complete our inquiry form. For families who cannot travel to Alabama, we also provide live video walkthroughs (FaceTime/Zoom) so you can meet the puppies virtually.',
      },
      {
        question: 'Do you offer delivery, and how much does it cost?',
        answer:
          "Yes, we deliver puppies ourselves. Meeting you halfway is usually free. Delivery to your door has a fee that depends on the distance, and we agree on it with you in advance. If the breeder flies with your puppy, you arrange the breeder's travel.",
      },
      {
        question: 'How long does delivery take?',
        answer:
          "We make most deliveries by car, within about eight hours of Falkville. Flights depend on the route and schedule. We'll set the day and meeting place with you before the trip.",
      },
      {
        question: 'What age are puppies when they go home?',
        answer:
          'Puppies go home when they are age-appropriate and cleared for transition. Exact timing depends on the puppy and veterinary guidance, and it will be confirmed before pickup/delivery.',
      },
    ],
  },
  {
    category: 'Health & Veterinary',
    icon: Stethoscope,
    iconColor: 'text-green-400',
    items: [
      {
        question: 'What documents come with the puppy?',
        answer:
          'Every puppy goes home with veterinary and vaccination records, a deworming record, microchip details, AKC registration, and a signed contract. We also send you home with our starter guide for nutrition and training.',
      },
      {
        question: 'What vaccinations does the puppy receive before going home?',
        answer:
          "Puppies receive age-appropriate veterinary care and vaccinations based on their age at pickup. You'll receive the puppy's health and vaccination records at transfer.",
      },
      {
        question: 'Do you do genetic testing on the parents?',
        answer:
          "Yes. Our parent dogs have genetic tests, mostly through Animal Genetics, and regular vet exams. Ask us for the results for your puppy's parents, and we'll show you which conditions were tested.",
        link: {
          text: 'Learn what Bulldog health testing means \u2192',
          href: '/blog/choose-healthy-bulldog-puppy-health-tests',
        },
      },
      {
        question: 'What does the health guarantee cover?',
        answer:
          "Our contract covers life-threatening congenital and hereditary defects for one year from your puppy's date of birth. For the guarantee to apply, a licensed veterinarian must examine your puppy within 48 hours after you receive them. If a covered defect causes your puppy's death within that year, we provide a replacement puppy from the next available litter.",
      },
      {
        question: 'What is NOT covered by the health guarantee?',
        answer:
          'The guarantee is limited to life-threatening congenital and hereditary defects. It is void if your puppy does not see a licensed veterinarian within 48 hours after you receive them. Claims need a written statement from your veterinarian. Read the full terms in your contract before you sign.',
      },
    ],
  },
  {
    category: 'Breeding Program',
    icon: Heart,
    iconColor: 'text-rose-400',
    items: [
      {
        question: 'How often do you have new litters?',
        answer:
          'We have limited, planned litters throughout the year. Timing varies based on our breeding program and availability.',
      },
      {
        question: 'Can I reserve a puppy from a future litter?',
        answer:
          "You can join our free waitlist for French or English Bulldogs, and we'll contact you when we have news about a litter. The waitlist doesn't reserve a puppy. You pay a deposit only after you choose a puppy and sign a contract.",
      },
      {
        question: 'What breeds do you offer?',
        answer:
          'We primarily focus on French Bulldogs and English Bulldogs. If we have additional breeds or special pairings available, they will be listed on the website.',
      },
    ],
  },
  {
    category: 'AKC Registration',
    icon: Award,
    iconColor: 'text-purple-400',
    items: [
      {
        question: 'Are all puppies AKC registered?',
        answer:
          'Yes, all of our puppies are AKC registered. Pet homes receive Limited registration, and homes with breeding rights receive Full registration.',
      },
      {
        question: 'Is registration included in the price?',
        answer:
          'Yes. Limited AKC registration comes with every pet-home puppy. Breeding rights with Full registration cost extra.',
      },
      {
        question: 'Do you offer breeding rights?',
        answer:
          'Breeding rights may be available for approved homes and require a separate agreement. Please contact us to discuss your goals and eligibility.',
      },
    ],
  },
  {
    category: 'Ongoing Support',
    icon: MessageCircle,
    iconColor: 'text-cyan-400',
    items: [
      {
        question: 'What support do you provide after purchase?',
        answer:
          'We provide ongoing support and are available to answer questions as your puppy grows. We want every family to feel confident after bringing their puppy home.',
      },
      {
        question: 'Do you provide feeding/vet recommendations?',
        answer:
          'Yes. We provide general care guidance (feeding, routine, transition tips) and can share recommendations when requested.',
        link: {
          text: 'Read our nutrition guide on raw vs dry food \u2192',
          href: '/blog/dry-food-vs-raw-diet-bulldogs',
        },
      },
      {
        question: 'Can I reach out months after purchase?',
        answer: "Absolutely. You're welcome to contact us anytime with questions.",
      },
    ],
  },
];

// Flattened FAQ items for JSON-LD schema
export const faqItemsFlat = faqData.flatMap((cat) =>
  cat.items.map((item) => ({ question: item.question, answer: item.answer })),
);
