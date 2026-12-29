type HoursEntry = {
  day: string;
  opens: string;
  closes: string;
};

// Hours for calls and messages. Visits are by appointment only.
const DEFAULT_HOURS: HoursEntry[] = [
  { day: 'Monday', opens: '10:00', closes: '21:00' },
  { day: 'Tuesday', opens: '10:00', closes: '21:00' },
  { day: 'Wednesday', opens: '10:00', closes: '21:00' },
  { day: 'Thursday', opens: '10:00', closes: '21:00' },
  { day: 'Friday', opens: '10:00', closes: '21:00' },
  { day: 'Saturday', opens: '10:00', closes: '21:00' },
  { day: 'Sunday', opens: '10:00', closes: '21:00' },
];

// Service Area Business: the kennel is a private home. Only the town is ever public, so the
// address is a constant and is deliberately NOT configurable through NEXT_PUBLIC_* env vars.
// See docs/adr-address-privacy.md before adding a street address or coordinates here.
const PUBLIC_ADDRESS = {
  addressLocality: 'Falkville',
  addressRegion: 'AL',
  postalCode: '35622',
  addressCountry: 'US',
  display: 'Falkville, AL',
};

const PUBLIC_MAP_QUERY = encodeURIComponent(
  `${PUBLIC_ADDRESS.addressLocality}, ${PUBLIC_ADDRESS.addressRegion} ${PUBLIC_ADDRESS.postalCode}`,
);

function readHours(): HoursEntry[] {
  const raw = process.env.NEXT_PUBLIC_CONTACT_HOURS;
  if (!raw) {
    return DEFAULT_HOURS;
  }

  try {
    const parsed = JSON.parse(raw) as HoursEntry[];
    if (
      Array.isArray(parsed) &&
      parsed.every((entry) => entry.day && entry.opens && entry.closes)
    ) {
      return parsed;
    }
  } catch {
    // fall back to textual parsing below
  }

  if (typeof raw === 'string') {
    const segments = raw
      .split(';')
      .map((segment) => segment.trim())
      .filter(Boolean);
    if (segments.length > 0) {
      const parsed: HoursEntry[] = segments
        .map((segment) => {
          const [dayPart, timePart] = segment.split(/\s*:\s*/);
          if (!dayPart || !timePart) {
            return null;
          }
          const [opens, closes] = timePart.split(/\s*-\s*/);
          if (!opens || !closes) {
            return null;
          }
          return {
            day: dayPart,
            opens,
            closes,
          };
        })
        .filter((entry): entry is HoursEntry => Boolean(entry));

      if (parsed.length > 0) {
        return parsed;
      }
    }
  }

  return DEFAULT_HOURS;
}

const GOOGLE_PROFILE_URL = 'https://maps.google.com/?cid=10462491276544604653';

export const BUSINESS_PROFILE = {
  name: 'Exotic Bulldog Legacy',
  legalName: 'Exotic Bulldog Legacy Kennels LLC',
  description:
    'Responsible French & English bulldog breeding program in Falkville, Alabama with concierge placement support.',
  slogan: 'Trusted French & English bulldogs raised with southern warmth.',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'mosss73@myyahoo.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '+17727779757',
  address: PUBLIC_ADDRESS,
  areaServed: ['Alabama', 'Georgia', 'Florida', 'Tennessee'],
  priceRange: '$$$',
  logo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://exoticbulldoglegacy.com'}/images/brand/logo.webp`,
  profileLinks: [
    'https://www.facebook.com/p/Exotic-Bulldog-Legacy-61584084320128/',
    GOOGLE_PROFILE_URL,
  ],
  googleProfileUrl: GOOGLE_PROFILE_URL,
  /** Opens the "write a review" window of the Google Business Profile. */
  googleReviewUrl: 'https://g.page/r/Ce15ECRiPDKREAE/review',
  imageGallery: [
    '/images/reviews/sarah-charlie.webp',
    '/images/reviews/mark-lisa-duke.webp',
    '/images/reviews/cameron-milo.webp',
  ],
  hours: readHours(),
  mapEmbedUrl: `https://maps.google.com/maps?q=${PUBLIC_MAP_QUERY}&z=11&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${PUBLIC_MAP_QUERY}`,
};
