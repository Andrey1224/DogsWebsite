import type { BlogClientPost } from '@/app/(site)/(chrome)/blog/blog-client';
import type { PostCategory } from '@/sanity/lib/queries';

export type LocalPostDetails = Omit<BlogClientPost, 'category'> & {
  category: PostCategory;
  categoryLabel?: string;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  updatedAt?: string;
  publishedAt: string; // ISO format for sorting
};

export const LOCAL_POSTS: LocalPostDetails[] = [
  {
    id: 'local-post-french-bulldog-vs-english-bulldog',
    slug: 'french-bulldog-vs-english-bulldog',
    title: 'French Bulldog vs. English Bulldog: Which Is Right for Your Family?',
    excerpt:
      'French Bulldog or English Bulldog? Compare their personality, size, exercise needs, family fit, and signature sense of humor before choosing your companion.',
    category: 'Breeds',
    categoryLabel: 'Bulldog Breed Guide',
    readTime: '8 min',
    date: 'October 4, 2026',
    image: '/images/blog/french-bulldog-vs-english-bulldog.jpg',
    imageAlt:
      'Side-by-side comparison of a Fluffy French Bulldog and an English Bulldog from Exotic Bulldog Legacy.',
    featured: false,
    seoTitle: 'French vs. English Bulldog: Weight, Drool, Energy & Quiz',
    seoDescription:
      'Choosing between a French and English Bulldog? Compare adult weight, lifespan, drooling, shedding, and alone time, then take our quick breed quiz.',
    updatedAt: '2026-12-26T18:00:00.000Z',
    publishedAt: '2026-10-04T17:00:00.000Z',
  },
  {
    id: 'local-post-dry-food-vs-raw-diet-bulldogs',
    slug: 'dry-food-vs-raw-diet-bulldogs',
    title:
      'Dry Food vs. Raw Diet for Bulldogs: How Industrial Kibble Destroys the Bulldog Microbiome',
    excerpt:
      'Many French and English Bulldog owners struggle with itching, red paws, ear infections, gas, and loose stools. At Exotic Bulldog Legacy, we believe the root problem often starts in the gut — and industrial kibble is one of the biggest reasons bulldogs suffer.',
    category: 'Nutrition',
    categoryLabel: 'Bulldog Nutrition',
    readTime: '7 min',
    date: 'July 1, 2026',
    image: '/images/blog/dry-food-vs-raw-diet-bulldogs.jpg',
    imageAlt:
      'French Bulldog and English Bulldog with fresh raw food, meat, organs, fish, vegetables, and supplements for a bulldog nutrition article.',
    featured: false,
    seoTitle: 'Raw vs Kibble for Bulldogs | Gut Health & Microbiome',
    seoDescription:
      'Why industrial dry food contributes to itching, red paws, yeast, gas, and gut imbalance in French and English Bulldogs — and why raw feeding matters.',
    updatedAt: '2026-12-29T20:00:00.000Z',
    publishedAt: '2026-07-01T21:45:00.000Z',
  },
  {
    id: 'local-post-ultimate-guide-for-new-bulldog-owners',
    slug: 'ultimate-guide-for-new-bulldog-owners',
    title: 'French and English Bulldogs: The Ultimate Guide for New Owners',
    excerpt:
      'French and English Bulldogs are charismatic family members with the personality of a CEO and the face of an angel. Here is your essential guide to respiratory care, harnesses, climate control, water safety, joint protection, wrinkle hygiene, and nutrition — everything new owners need for a happy, healthy bulldog.',
    category: 'Care',
    categoryLabel: 'Bulldog Owner School',
    readTime: '7 min',
    date: 'July 21, 2026',
    image: '/images/blog/ultimate-guide-for-new-bulldog-owners.jpg',
    imageAlt:
      'French Bulldog and English Bulldog relaxing together comfortably on a couch, illustrating a new-owner care guide.',
    featured: true,
    seoTitle: 'New French & English Bulldog Owner Guide',
    seoDescription:
      'New French or English Bulldog owner? Learn daily care, breathing and heat safety, exercise, water safety, wrinkle hygiene, nutrition, and puppy preparation.',
    updatedAt: '2026-08-02T21:30:00.000Z',
    publishedAt: '2026-07-21T12:00:00.000Z',
  },
  {
    id: 'local-post-puppy-potty-training-101',
    slug: 'puppy-potty-training-101',
    title: 'Puppy Potty Training 101: From Pads to Outdoors Without Stress',
    excerpt:
      'Potty training is one of the first and most important steps in helping a new puppy adjust to your home. Explore indoor pads vs. outdoor training, the "landing strip" method, age-based bladder control milestones, and the golden rules for stress-free success.',
    category: 'Care',
    categoryLabel: 'Bulldog Owner School',
    readTime: '6 min',
    date: 'July 21, 2026',
    image: '/images/blog/puppy-potty-training-101.jpg',
    imageAlt: 'Bulldog puppy learning an indoor potty training routine.',
    featured: false,
    seoTitle: 'How to Potty Train a Puppy: Step-by-Step',
    seoDescription:
      'Learn how to potty train a puppy with pads or outdoor trips, a realistic age-based schedule, positive reinforcement, accident cleanup, and transition steps.',
    updatedAt: '2026-08-02T21:30:00.000Z',
    publishedAt: '2026-07-21T11:00:00.000Z',
  },
  {
    id: 'local-post-bringing-puppy-home-first-weeks',
    slug: 'bringing-puppy-home-first-weeks',
    title: 'Bringing a Puppy Home: Stress-Free Training from Day One',
    excerpt:
      'Bringing a puppy home is exciting, but the first few weeks shape habits that can last a lifetime. Learn how to build a safe routine, potty habits, calm boundaries, confidence, and essential first commands from day one.',
    category: 'Care',
    categoryLabel: 'Bulldog Owner School',
    readTime: '8–9 min',
    date: 'September 8, 2026',
    image: '/images/blog/bringing-puppy-home-first-weeks.jpg',
    imageAlt:
      'Young girl training a bulldog puppy outdoors with a high-five during early puppy training',
    featured: false,
    seoTitle: 'Bringing a Puppy Home: First Weeks Training Guide',
    seoDescription:
      'Bringing a puppy home? Learn how to build a safe routine, potty habits, calm boundaries, confidence, and essential puppy training from day one.',
    publishedAt: '2026-09-08T12:00:00.000Z',
  },
  {
    id: 'local-post-choose-healthy-bulldog-puppy-health-tests',
    slug: 'choose-healthy-bulldog-puppy-health-tests',
    title: 'How to Choose a Healthy Bulldog Puppy: DNA Health Tests & Vet Checkup Guide',
    excerpt:
      'Choosing a Bulldog puppy is about more than color, wrinkles, or personality. Learn which parent DNA tests, veterinary checks, and health records can help you make a more informed decision before bringing your puppy home.',
    category: 'Health',
    categoryLabel: 'Bulldog Health',
    readTime: '7–8 min',
    date: 'September 8, 2026',
    image: '/images/blog/choose-healthy-bulldog-puppy-health-tests.jpg',
    imageAlt:
      'Veterinarian examining a French Bulldog puppy with a stethoscope during a pre-sale puppy health check.',
    featured: false,
    seoTitle: 'How to Choose a Healthy Bulldog Puppy | Health Tests',
    seoDescription:
      'Learn what DNA health tests, veterinary checks, records, and breeder questions to review before choosing a French or English Bulldog puppy.',
    publishedAt: '2026-09-08T12:05:00.000Z',
  },
  {
    id: 'local-post-high-carb-commercial-dog-food-risks',
    slug: 'high-carb-commercial-dog-food-risks',
    title: 'Why High-Carbohydrate Commercial Dog Food Can Harm Your Dog’s Health',
    excerpt:
      'Commercial dog food often contains far more carbohydrates than dogs naturally need. This article explains how high-carb diets affect digestion, skin health, and metabolism, and how to choose food that better supports your dog’s natural nutritional needs.',
    category: 'Nutrition',
    categoryLabel: 'Bulldog Nutrition',
    readTime: '5 min',
    date: 'March 11, 2026',
    image:
      'https://cdn.sanity.io/images/pmvtmbpa/production/e421d5e9f7b0cf49c80557301f54d8d0a3e7d2f2-1024x1024.jpg',
    imageAlt: 'Dog eating food from a bowl illustrating healthy vs high carbohydrate dog diet',
    featured: true,
    seoTitle: 'High-Carb Dog Food: Why Commercial Diets May Harm Your Dog',
    seoDescription:
      'Learn how high-carbohydrate commercial dog food affects digestion, skin health, and metabolism. Discover how to choose a healthier diet for your dog.',
    publishedAt: '2026-03-11T21:03:37.502Z',
  },
  {
    // Keep new posts at the end: "You might also like" takes the first posts of this list.
    id: 'local-post-how-to-avoid-bulldog-puppy-scams-alabama',
    slug: 'how-to-avoid-bulldog-puppy-scams-alabama',
    title: 'How to Avoid a Bulldog Puppy Scam in Alabama',
    excerpt:
      'Scammers have used our puppies’ photos and copied our page. Learn how common bulldog scams work and how to check a breeder before you send money.',
    category: 'Care',
    categoryLabel: 'Puppy Buyer Safety',
    readTime: '6 min',
    date: 'December 29, 2026',
    image: '/images/blog/how-to-avoid-bulldog-puppy-scams-alabama.jpg',
    imageAlt: 'French Bulldog puppy raised by Exotic Bulldog Legacy sitting in the grass.',
    featured: false,
    seoTitle: 'How to Avoid a Bulldog Puppy Scam in Alabama',
    seoDescription:
      'Scammers copied our page and used our puppy photos. Learn how bulldog puppy scams work and how to check a breeder in Alabama before you send money.',
    publishedAt: '2026-12-29T18:00:00.000Z',
  },
  {
    id: 'local-post-french-bulldog-colors-genetics-buyers-guide',
    slug: 'french-bulldog-colors-genetics-buyers-guide',
    title: 'French Bulldog Colors & Genetics: What Buyers Should Know',
    excerpt:
      'What do blue, lilac, cocoa, merle, and fluffy mean? Learn which colors carry health risks and which test results to ask a breeder for.',
    category: 'Health',
    categoryLabel: 'French Bulldog Colors',
    readTime: '5 min',
    date: 'December 29, 2026',
    image: '/images/blog/french-bulldog-colors-genetics-buyers-guide.jpg',
    imageAlt: 'Two merle bulldog puppies from Exotic Bulldog Legacy on a white blanket.',
    featured: false,
    seoTitle: 'French Bulldog Colors & Genetics: Buyer’s Guide',
    seoDescription:
      'Learn what blue, lilac, cocoa, merle, and fluffy mean in French Bulldogs, which colors carry health risks, and which test results to ask a breeder for.',
    publishedAt: '2026-12-29T19:00:00.000Z',
  },
];

export function getLocalPost(slug: string): LocalPostDetails | undefined {
  return LOCAL_POSTS.find((p) => p.slug === slug);
}

/**
 * Helper to remove any Sanity posts that are already defined in LOCAL_POSTS.
 * This enforces local-over-Sanity precedence and prevents duplicates.
 */
export function deduplicateSanityPosts<T extends { slug: string } | { slug: { current: string } }>(
  sanityPosts: T[],
): T[] {
  return sanityPosts.filter((post) => {
    const slug = typeof post.slug === 'string' ? post.slug : post.slug.current;
    return !LOCAL_POSTS.some((lp) => lp.slug === slug);
  });
}
