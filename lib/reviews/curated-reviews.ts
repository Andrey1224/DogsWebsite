import type { Review } from './types';

type CuratedReview = {
  /** Unique and stable, e.g. `google-jane-d-2026-12`. */
  id: string;
  source: 'google' | 'facebook_manual' | 'manual';
  authorName: string;
  authorLocation?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** The author's own words, unedited. */
  body: string;
  /** Date of the review, `YYYY-MM-DD`. */
  date: string;
  /** Files in `public/images/reviews/`, e.g. `/images/reviews/jane.webp`. */
  photoUrls?: string[];
  /** Also show it in the home page carousel. */
  featured?: boolean;
};

/**
 * Reviews added by hand. Real customer reviews only: never placeholders or invented text.
 * They are shown together with the published reviews from the database, so do not repeat those here.
 *
 * Example:
 * {
 *   id: 'google-jane-d-2026-12',
 *   source: 'google',
 *   authorName: 'Jane D.',
 *   rating: 5,
 *   body: 'Text copied from the Google review.',
 *   date: '2026-12-01',
 *   featured: true,
 * },
 */
const CURATED_REVIEWS: CuratedReview[] = [
  // Google shows only relative dates ("3 weeks ago"), so the days below are approximate.
  {
    id: 'google-jajuan-foster-2026-12',
    source: 'google',
    authorName: 'Jajuan Foster',
    rating: 5,
    body: `We couldn’t be happier with our experience with Exotic Bulldog Legacy! Major is absolutely amazing, beautifully bred and has the sweetest most laid back temperament. He is everything we could have hoped for and more!

A special thank you to Tetiana for being so helpful and knowledgeable, especially with nutrition. She took the time to answer my questions and help me establish a healthy diet and feeding routine for Major.

You can truly see the love and dedication that goes into these dogs. We couldn’t recommend Bulldog Legacy enough! We are so in love with our boy!`,
    date: '2026-12-02',
    photoUrls: ['/images/reviews/jajuan-major.webp'],
    featured: true,
  },
  {
    id: 'google-anna-glasco-2026-12',
    source: 'google',
    authorName: 'Anna Glasco',
    rating: 5,
    body: 'Such an amazing experience, very friendly, kind, Matilda, is such a joy, very healthy and full of life.',
    date: '2026-12-02',
    photoUrls: ['/images/reviews/anna-matilda.webp'],
  },
  {
    id: 'google-julia-torres-2026-09',
    source: 'google',
    authorName: 'Julia Torres',
    rating: 5,
    body: `⭐️⭐️⭐️⭐️⭐️

I can’t say enough wonderful things about this breeder! You can truly tell how much love and care goes into raising her puppies.

They are raised in a loving environment, well cared for, and treated like family from the very beginning. My Frenchie has the sweetest personality, and I’m so thankful to have such a wonderful dog.

You can tell this isn’t just about breeding dogs for her—she genuinely loves them and wants the very best for every puppy. I would absolutely recommend her to anyone looking for a French Bulldog! ❤️🐾`,
    date: '2026-09-27',
    photoUrls: ['/images/reviews/julia-frenchies.webp'],
  },
  {
    id: 'google-megan-hollingsworth-2026-09',
    source: 'google',
    authorName: 'Megan Hollingsworth',
    rating: 5,
    body: 'Tetiana Moss with exotic bulldoglegacy is amazing! We had the best experience with her! We had great communication and I was able to visit my sweet lil guy until I was able to pick him up once he was old enough and ready to go!! We love our little stitch man! He is healthy and beautiful and the perfect addition to our family!! ❤️❤️🥰🥰 I would definitely recommend getting a sweet baby from Tetiana!!',
    date: '2026-09-22',
    photoUrls: ['/images/reviews/megan-stitch.webp'],
  },
  {
    id: 'google-alenka-lenka-2026-09',
    source: 'google',
    authorName: 'Аленка Ленка',
    rating: 5,
    body: 'I can’t thank enough for bringing such a wonderful Frenchie into my life! I got my puppy about a year and a half ago, and I am continuously amazed by how healthy, happy, and well-adjusted they are. From day one, it was clear how much love and care goes into their breeding program. Finding a responsible breeder who truly prioritizes the health and well-being of French Bulldogs is rare, and I am so grateful I found them. I highly recommend them to anyone looking for a healthy, beloved fur baby!',
    date: '2026-09-22',
    photoUrls: ['/images/reviews/alenka-frenchie.webp'],
  },
  {
    id: 'google-blair-laster-2026-09',
    source: 'google',
    authorName: 'Blair Laster',
    rating: 5,
    body: `I love Tetiana! She is the best bulldog breeder hands down. She is very knowledgeable and really loves all of her pups. She also stays in touch for any needs you may have after you bring your new baby home. We love our sweet Sachi. She is happy and healthy!
I 100% recommend Exotic Bulldog Legacy!`,
    date: '2026-09-22',
    photoUrls: ['/images/reviews/blair-sachi.webp'],
  },
  {
    id: 'google-tyler-rollo-2026-09',
    source: 'google',
    authorName: 'Tyler Rollo',
    rating: 5,
    body: 'Tetiana runs a very professional business. Me and my wife have got two different French Bulldogs from her and they are wonderful. Would highly recommend her dogs to anyone. She is very friendly and stays on top of the vet visits and making sure the pups are healthy. She also will check in with you after the fact to see how the dogs are doing.',
    date: '2026-09-22',
    photoUrls: ['/images/reviews/tyler-frenchie.webp'],
    featured: true,
  },
  {
    id: 'google-neely-heatherly-2026-09',
    source: 'google',
    authorName: 'Neely Heatherly',
    rating: 5,
    body: 'They are beautiful..well behaved with the sweetest disposition!',
    date: '2026-09-22',
  },
  {
    id: 'google-jeremy-scott-2026-09',
    source: 'google',
    authorName: 'Jeremy Scott',
    rating: 5,
    body: 'We are so happy with new addition. Our new puppy is so happy and healthy you can tell she was so loved and well taken care of.',
    date: '2026-09-22',
  },
  {
    id: 'google-james-duperre-2026-09',
    source: 'google',
    authorName: 'James Duperre',
    rating: 5,
    body: 'Love our pup she is top quality, breeder was amazing and really cared',
    date: '2026-09-22',
    photoUrls: ['/images/reviews/james-frenchie.webp'],
  },
  {
    id: 'google-nicky-hardin-2026-09',
    source: 'google',
    authorName: 'Nicky Hardin',
    rating: 5,
    body: 'We bought a beautiful girl named Daisy from Tetiana. The process was easy and we are very happy with our new family member!',
    date: '2026-09-22',
    photoUrls: ['/images/reviews/nicky-daisy.webp'],
  },
];

export function toReview(entry: CuratedReview): Review {
  const createdAt = `${entry.date}T00:00:00.000Z`;
  return {
    id: entry.id,
    source: entry.source,
    isPublished: true,
    isFeatured: entry.featured ?? false,
    authorName: entry.authorName,
    authorLocation: entry.authorLocation ?? null,
    rating: entry.rating,
    body: entry.body,
    headline: null,
    visitDate: entry.date,
    photoUrls: entry.photoUrls ?? [],
    sourceUrl: null,
    createdAt,
    updatedAt: createdAt,
  };
}

export const curatedReviews: Review[] = CURATED_REVIEWS.map(toReview);
