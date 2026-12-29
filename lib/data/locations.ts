import { formatPriceRange, PRICE_RANGES } from '@/lib/config/prices';

export type DeliveryOption = { type: string; description: string };
export type Testimonial = { name: string; city: string; text: string };
export type FaqItem = { question: string; answer: string };
export type FamilyNote = {
  heading: string;
  text: string;
  links: { label: string; href: string }[];
};

export type Location = {
  slug: string;
  city: string;
  state: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroText: string;
  driveTimeMinutes?: number;
  deliveryOptions: DeliveryOption[];
  localTestimonials?: Testimonial[];
  familyNote?: FamilyNote;
  faq: FaqItem[];
  localContext?: string[];
  nearbyAreas?: string[];
  isIndexable?: boolean;
  /**
   * Optional per-location override for the "available puppies" section heading/intro.
   * Falls back to the shared generic copy when omitted.
   */
  availableHeading?: string;
  availableIntro?: string;
};

export const locations: Location[] = [
  {
    slug: 'birmingham-al',
    city: 'Birmingham',
    state: 'AL',
    metaTitle: 'French & English Bulldog Puppies Near Birmingham, AL',
    metaDescription:
      'Browse French and English Bulldog puppies available near Birmingham, Alabama. View current profiles and plan Falkville-area pickup or delivery by the breeder.',
    heroTitle: 'French & English Bulldog Puppies Near Birmingham, Alabama',
    heroText:
      'Looking for a French or English Bulldog puppy near Birmingham? Exotic Bulldog Legacy is based near Falkville, Alabama, roughly an hour from much of the Birmingham metro depending on your starting point and traffic. Browse current puppy profiles, pricing, temperament notes, and available health information, then contact us to arrange pickup by appointment or discuss delivery options.',
    driveTimeMinutes: 60,
    availableHeading: 'Available Bulldog Puppies for Birmingham Families',
    availableIntro:
      'Current French and English Bulldog puppy profiles are updated as availability changes. Open a profile to review photos, pricing, temperament notes, and available health information.',
    deliveryOptions: [
      {
        type: 'Pickup by Appointment',
        description:
          'Our pickup area is near Falkville, approximately an hour from much of the Birmingham metro depending on the starting point, route, and traffic. Contact us to arrange an appointment before traveling. We will send you the full address when you schedule a visit.',
      },
      {
        type: 'Delivery by Car',
        description:
          'We can drive your puppy to the Birmingham area ourselves. Meeting halfway is usually free, and delivery to your door has a fee we agree on in advance. Settle the plan with us before placing a deposit.',
      },
      {
        type: 'Delivery by Air',
        description:
          'Buying from outside Alabama? The breeder can fly with your puppy to an airport we agree on, and you arrange the breeder’s travel. You can also fly in and meet us at an airport near Falkville.',
      },
    ],
    faq: [
      {
        question: 'What Bulldog puppies are currently available near Birmingham?',
        answer:
          "The available-puppy section on this page uses our current puppy records. Open a profile to review the puppy's status, photos, published price, temperament notes, and available health information. Availability may change when a puppy is reserved.",
      },
      {
        question: 'How far is Exotic Bulldog Legacy from Birmingham?',
        answer:
          'Our pickup area is near Falkville, approximately an hour from much of the Birmingham metro. Actual driving time depends on your starting point, route, and traffic. Contact us before traveling to arrange an appointment.',
      },
      {
        question: 'Can a puppy be delivered to Birmingham?',
        answer:
          'Pickup near Falkville is available by appointment. We can also meet you halfway, usually for free, or drive your puppy to your door for a fee we agree on in advance. Settle the plan with us before placing a deposit.',
      },
      {
        question: 'What deposit is required to reserve a puppy?',
        answer:
          'A $300 non-refundable deposit reserves an approved available puppy and is applied to the final purchase price. Review the current deposit terms and complete the buyer-approval process before submitting payment.',
      },
      {
        question: 'What health information is available with a puppy?',
        answer:
          'Available health information can vary by puppy and breeding pair. Ask to review the records available for the specific puppy and parents. Puppies receive age-appropriate veterinary care before going home, and the applicable health-guarantee terms are provided in the signed contract.',
      },
    ],
    familyNote: {
      heading: 'Before You Choose a Puppy',
      text: 'Before reserving, see available Bulldog puppies, learn how to review Bulldog health tests, and read puppy-family reviews. Contact us about Birmingham pickup or delivery, and review deposit and delivery terms before placing a deposit.',
      links: [
        { label: 'See available Bulldog puppies', href: '/puppies' },
        {
          label: 'Learn how to review Bulldog health tests',
          href: '/blog/choose-healthy-bulldog-puppy-health-tests',
        },
        { label: 'Read puppy-family reviews', href: '/reviews' },
        { label: 'Contact us about Birmingham pickup or delivery', href: '/contact' },
        { label: 'Review deposit and delivery terms', href: '/terms' },
      ],
    },
    localContext: [
      'Birmingham families can plan an appointment near Falkville or ask us to deliver. Availability, delivery timing, and the puppy’s go-home date should be confirmed before making travel plans.',
      'For a comfortable ride home, bring a secured travel crate or restraint, water, cooling supplies during warm weather, and the veterinarian contact you plan to use after pickup.',
    ],
    nearbyAreas: ['Hoover', 'Homewood', 'Vestavia Hills', 'Mountain Brook', 'Pelham', 'Trussville'],
  },
  {
    slug: 'huntsville-al',
    city: 'Huntsville',
    state: 'AL',
    metaTitle: 'French & English Bulldog Puppies Near Huntsville, AL',
    metaDescription:
      'French and English Bulldog puppies from a small family kennel about 45 minutes from Huntsville, AL. See photos and prices, then plan a visit or video call.',
    heroTitle: 'French & English Bulldog Puppies Near Huntsville, Alabama',
    heroText:
      "Looking for a French or English Bulldog puppy near Huntsville? We're a small family kennel near Falkville, Alabama, about 45 minutes from Huntsville and a little closer to Madison. See who's available below, then come meet us by appointment. If the drive has to wait, we can introduce you to a puppy over video.",
    driveTimeMinutes: 45,
    deliveryOptions: [
      {
        type: 'Pickup by Appointment',
        description:
          'Our kennel is near Falkville, AL, about 40 miles from Huntsville. Contact us to arrange an appointment before traveling to Falkville.',
      },
      {
        type: 'Delivery by the Breeder',
        description:
          'We drive puppies to families ourselves. Meeting halfway is usually free, and delivery to your door has a fee we agree on in advance. You sign a contract before we schedule pickup or delivery.',
      },
    ],
    faq: [
      {
        question: 'How far is the kennel from Huntsville?',
        answer:
          'Our kennel is near Falkville, AL, about 40 miles from Huntsville and 30 miles from Madison. Plan on roughly 45 minutes from Huntsville, depending on traffic and where you start. After we talk and set a time for your visit, we will send you the full address. Most Huntsville families make a relaxed day trip of the visit.',
      },
      {
        question: 'Can I arrange delivery instead of driving to Falkville?',
        answer:
          'Yes. We can meet you halfway, usually for free, or drive your puppy to your door for a fee we agree on in advance. You sign a contract before we schedule pickup or delivery.',
      },
      {
        question: 'What is currently available for Huntsville families?',
        answer:
          'Availability changes as litters are born and reserved. Review the puppy profiles shown on this page for what is currently available, or browse the full current list on our Puppies page.',
      },
      {
        question: 'What health information comes with a Huntsville puppy?',
        answer:
          'Ask us for available parent health-testing documentation. Puppies receive age-appropriate vaccinations, deworming, a microchip, and a full veterinary exam before going home. Guarantee terms are outlined in the signed contract.',
      },
    ],
    localContext: [
      'Huntsville, Madison, and Rocket City families usually choose pickup by appointment near Falkville or coordinate delivery when schedules make the drive difficult. Confirm the puppy’s availability and pickup window before traveling.',
      'Work and travel schedules can change quickly, so contact us before placing a deposit if your timing depends on a specific delivery window.',
    ],
    nearbyAreas: ['Madison', 'Decatur', 'Athens', 'Hartselle', 'Scottsboro', 'Muscle Shoals'],
    familyNote: {
      heading: 'Before Your Visit',
      text: 'Take a look at what is currently available, review how we evaluate parent and puppy health tests, and reach out any time to schedule a video call, an in-person visit, or pickup near Falkville.',
      links: [
        { label: 'See available Bulldog puppies', href: '/puppies' },
        {
          label: 'Review our health-test guide',
          href: '/blog/choose-healthy-bulldog-puppy-health-tests',
        },
        { label: 'Contact us to schedule', href: '/contact' },
      ],
    },
  },
  {
    slug: 'cullman-al',
    city: 'Cullman',
    state: 'AL',
    metaTitle: 'Bulldog Puppies Near Cullman, Alabama',
    metaDescription:
      'Browse French and English Bulldog puppies near Cullman, Alabama. Exotic Bulldog Legacy is based near Falkville with pickup by appointment, health records, and vet-checked puppies.',
    heroTitle: 'French & English Bulldog Puppies Near Cullman, Alabama',
    heroText:
      'Exotic Bulldog Legacy raises French and English Bulldogs at home near Falkville, about 20 minutes north of Cullman. Browse our current puppies online, then meet them on a video call or visit us by appointment before you decide.',
    driveTimeMinutes: 20,
    availableHeading: 'Available Bulldog Puppies for Cullman Families',
    availableIntro:
      'Open a profile for photos, the price, temperament notes, and available health information.',
    deliveryOptions: [
      {
        type: 'Local Pickup by Appointment',
        description:
          'Cullman families are close enough for a straightforward pickup near Falkville. We will send you the full address when you schedule a visit.',
      },
      {
        type: 'Meetup or Home Delivery',
        description:
          'If the drive to Falkville does not work for you, we can meet you partway or bring your puppy to your door for a fee we agree on in advance. Tell us before you reserve.',
      },
      {
        type: 'Longer Distances',
        description:
          'Is the puppy going to family outside North Alabama? We drive up to about eight hours from Falkville. For longer trips, the breeder can fly with your puppy to an airport we agree on, and you arrange the breeder’s travel.',
      },
    ],
    faq: [
      {
        question: 'How close is Exotic Bulldog Legacy to Cullman?',
        answer:
          'We are based near Falkville, approximately 16 miles or about 20 minutes north of Cullman in normal driving conditions. Travel time varies by your starting point, traffic, and weather. We will send you the full address when you schedule a visit.',
      },
      {
        question: 'Can I meet a puppy before I pay a deposit?',
        answer:
          'Yes. Contact us to set a time for a visit or a video call. We are a family home, not a pet store, so please don’t stop by without an appointment. You pay a deposit only after you choose a puppy and sign a contract.',
      },
      {
        question: 'How much do your Bulldog puppies cost?',
        answer: `For a pet home, French Bulldogs are typically ${formatPriceRange(PRICE_RANGES.french.pet, ' to ')}, Fluffy French Bulldogs are ${formatPriceRange(PRICE_RANGES.fluffyFrench.pet, ' to ')}, and English Bulldogs are ${formatPriceRange(PRICE_RANGES.english.pet, ' to ')}. Breeding rights cost more. Individual puppy prices may vary.`,
      },
      {
        question: 'What if you don’t have the right puppy now?',
        answer:
          'Join our free waitlist for French or English Bulldogs, and we’ll contact you when we have news about a litter. The waitlist doesn’t reserve a puppy.',
      },
      {
        question: 'What comes with a puppy picked up near Cullman?',
        answer:
          'Each puppy goes home with a full veterinary exam, vaccination and deworming records, a microchip, and AKC registration. The puppy profile and policies explain the available records and guarantee terms in more detail.',
      },
      {
        question: 'How do I reserve a Bulldog puppy near Cullman?',
        answer:
          'Start with the current puppy profiles, contact us with questions, and review the health and deposit policies. A $300 non-refundable deposit reserves an available puppy and is applied to the final purchase price.',
      },
    ],
    familyNote: {
      heading: 'Before You Choose a Puppy',
      text: 'Compare prices, learn how to check a breeder, and read what other families say about us. If you don’t see the right puppy today, join the waitlist.',
      links: [
        { label: 'See typical prices', href: '/puppies#prices' },
        { label: 'Join the waitlist', href: '/waitlist' },
        {
          label: 'Learn how to avoid a puppy scam',
          href: '/blog/how-to-avoid-bulldog-puppy-scams-alabama',
        },
        { label: 'Read family reviews', href: '/reviews' },
      ],
    },
    localContext: [
      'Cullman County is centrally positioned along Interstate 65 between Huntsville and Birmingham, while our pickup area near Falkville is a short drive north of Cullman. That makes an appointment practical for many North Alabama families without claiming a separate Cullman storefront.',
      'Before leaving home, confirm the puppy’s status and pickup time. Bring a secured crate or canine restraint, water, cleanup supplies, and a plan for a veterinary visit after the puppy settles in.',
    ],
    nearbyAreas: ['Good Hope', 'Hanceville', 'Vinemont', 'West Point', 'Fairview', 'Holly Pond'],
  },
  {
    slug: 'decatur-al',
    city: 'Decatur',
    state: 'AL',
    metaTitle: 'Bulldog Puppies Near Decatur, Alabama',
    metaDescription:
      'Explore French and English Bulldog puppies near Decatur, Alabama. Our Falkville-area pickup location is about 30 minutes away, with health records, support, and delivery options.',
    heroTitle: 'French & English Bulldog Puppies Near Decatur, Alabama',
    heroText:
      'Decatur and Morgan County families are within an easy drive of our Falkville-area pickup location. Browse available puppies, compare our health and reservation policies, and contact Exotic Bulldog Legacy to plan a safe pickup or discuss delivery options.',
    driveTimeMinutes: 30,
    deliveryOptions: [
      {
        type: 'Pickup by Appointment',
        description:
          'Falkville is roughly 20 miles south of Decatur. Once a puppy is reserved, we coordinate a private pickup window that works for the puppy’s go-home schedule.',
      },
      {
        type: 'Meetup or Home Delivery',
        description:
          'If you cannot travel to Falkville, we can meet you partway, usually for free, or drive your puppy to your door for a fee we agree on in advance. Ask us before placing a deposit.',
      },
      {
        type: 'Delivery by Air',
        description:
          'Coming from farther away? You can fly to the airport nearest us, and we will meet you there with your puppy. The breeder can also fly with your puppy to an airport we agree on, and you arrange the breeder’s travel.',
      },
    ],
    faq: [
      {
        question: 'How far is the pickup area from Decatur?',
        answer:
          'Falkville is roughly 20 miles south of Decatur, commonly around a 30-minute drive in normal conditions. Your actual time depends on your starting point, traffic, and weather. We will send you the full address when you schedule a visit.',
      },
      {
        question: 'Do you serve Hartselle and Priceville families?',
        answer:
          'Yes. Hartselle, Priceville, Trinity, and other Morgan County families can use the same appointment and delivery process. Contact us to confirm current puppy availability before planning a visit.',
      },
      {
        question: 'Can I meet an available puppy before pickup?',
        answer:
          'Visits are handled by appointment and depend on puppy age, vaccination status, breeder schedule, and biosecurity. Contact us about the specific puppy so we can explain the safest available option.',
      },
      {
        question: 'What health protection is included for Decatur buyers?',
        answer:
          'The same health standards apply to every buyer: a full veterinary exam, age-appropriate vaccinations and deworming, and a microchip. Review the written policies for guarantee terms before reserving.',
      },
    ],
    localContext: [
      'Decatur sits on the Tennessee River in North Alabama, with Interstate 65 east of downtown. Falkville is approximately 20 miles south, so most Decatur-area pickups can be planned as a short same-day drive.',
      'Keep the return trip calm and climate controlled. Bring a secured crate or restraint, water, cleanup supplies, and avoid unnecessary public pet areas until your veterinarian confirms an appropriate vaccination and socialization plan.',
    ],
    nearbyAreas: ['Hartselle', 'Priceville', 'Trinity', 'Somerville', 'Danville', 'Moulton'],
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((loc) => loc.slug === slug);
}

export function getIndexableLocations(): Location[] {
  return locations.filter((loc) => loc.isIndexable !== false);
}
