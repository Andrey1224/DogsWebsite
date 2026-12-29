import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import ArticlePage, { generateMetadata } from './page';

vi.mock('next/image', () => ({
  __esModule: true,
  default: ({
    alt,
    fill,
    priority,
    ...props
  }: {
    alt: string;
    fill?: boolean;
    priority?: boolean;
  }) => {
    void fill;
    void priority;

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt={alt} {...props} />
    );
  },
}));

vi.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('notFound');
  }),
}));

vi.mock('@/sanity/lib/client', () => ({
  sanityFetch: vi.fn(),
}));

vi.mock('@/sanity/lib/image', () => ({
  urlFor: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    fit: vi.fn().mockReturnThis(),
    auto: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://images.example.com/post.jpg'),
  })),
}));

vi.mock('@/components/blog/portable-text', () => ({
  BlogPortableText: () => <div>Portable text body</div>,
}));

vi.mock('./share-buttons', () => ({
  ShareButtons: () => <div>Share buttons</div>,
}));

describe('ArticlePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the article CTA with service area link', async () => {
    const { sanityFetch } = await import('@/sanity/lib/client');

    vi.mocked(sanityFetch)
      .mockResolvedValueOnce({
        _id: 'post-1',
        title: 'How pickup works',
        slug: { current: 'how-pickup-works' },
        excerpt: 'Pickup and delivery overview.',
        category: 'Care',
        publishedAt: '2026-01-01T00:00:00.000Z',
        readTime: '5 min',
        mainImage: { asset: { _ref: 'image-ref' }, alt: 'Puppy' },
        featured: false,
        body: [],
      })
      .mockResolvedValueOnce([]);

    const component = await ArticlePage({
      params: Promise.resolve({ slug: 'how-pickup-works' }),
    });
    render(component);

    expect(screen.getByRole('link', { name: /view puppies/i })).toHaveAttribute('href', '/puppies');
    expect(screen.getByRole('link', { name: /view service areas/i })).toHaveAttribute(
      'href',
      '/locations',
    );
  });

  it('renders the local nutrition article with required internal links', async () => {
    const { sanityFetch } = await import('@/sanity/lib/client');

    vi.mocked(sanityFetch).mockResolvedValueOnce([]);

    const component = await ArticlePage({
      params: Promise.resolve({ slug: 'dry-food-vs-raw-diet-bulldogs' }),
    });
    render(component);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Dry Food vs\. Raw Diet/i);
    expect(screen.getByRole('link', { name: /view our available puppies/i })).toHaveAttribute(
      'href',
      '/puppies',
    );
    expect(screen.getByRole('link', { name: /contact exotic bulldog legacy/i })).toHaveAttribute(
      'href',
      '/contact',
    );
    expect(screen.getByRole('link', { name: /read our faq/i })).toHaveAttribute('href', '/faq');
    expect(screen.getByRole('link', { name: /review health & deposit policies/i })).toHaveAttribute(
      'href',
      '/terms',
    );
    expect(screen.getByRole('link', { name: /pickup & delivery in alabama/i })).toHaveAttribute(
      'href',
      '/locations',
    );
    expect(screen.getByRole('img', { name: /tatiana — author/i })).toHaveAttribute(
      'src',
      '/images/tatiana-author.webp',
    );

    const articleSchema = document.querySelector('#blog-posting-dry-food-vs-raw-diet-bulldogs');
    const breadcrumbSchema = document.querySelector(
      'nav[aria-label="Breadcrumb"] script[type="application/ld+json"]',
    );

    expect(articleSchema).not.toBeNull();
    expect(JSON.parse(articleSchema?.textContent ?? '{}')).toMatchObject({
      '@type': 'BlogPosting',
      headline: expect.stringMatching(/Dry Food vs\. Raw Diet/i),
    });
    expect(breadcrumbSchema).not.toBeNull();
  });

  it.each([
    ['ultimate-guide-for-new-bulldog-owners', /preparing for a bulldog puppy in alabama/i],
    ['puppy-potty-training-101', /start the routine before your alabama pickup/i],
  ])('links the local article %s to both priority city pages', async (slug, sectionHeading) => {
    const { sanityFetch } = await import('@/sanity/lib/client');

    vi.mocked(sanityFetch).mockResolvedValueOnce([]);

    const component = await ArticlePage({ params: Promise.resolve({ slug }) });
    render(component);

    expect(screen.getByRole('heading', { name: sectionHeading })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /huntsville/i })).toHaveAttribute(
      'href',
      '/locations/huntsville-al',
    );
    expect(screen.getByRole('link', { name: /birmingham/i })).toHaveAttribute(
      'href',
      '/locations/birmingham-al',
    );
    expect(screen.getByText(/Updated: August 2, 2026/i)).toBeInTheDocument();

    const articleSchema = document.querySelector(`#blog-posting-${slug}`);
    expect(JSON.parse(articleSchema?.textContent ?? '{}')).toMatchObject({
      '@type': 'BlogPosting',
      dateModified: '2026-08-02T21:30:00.000Z',
    });
  });

  it('uses search-focused metadata for the new potty-training article', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: 'puppy-potty-training-101' }),
    });

    expect(metadata.title).toBe('How to Potty Train a Puppy: Step-by-Step');
    expect(metadata.description).toMatch(/pads or outdoor trips/i);
    expect(new URL(String(metadata.alternates?.canonical)).pathname).toBe(
      '/blog/puppy-potty-training-101',
    );
  });

  it('renders the French vs English Bulldog guide with useful internal links', async () => {
    const { sanityFetch } = await import('@/sanity/lib/client');

    vi.mocked(sanityFetch).mockResolvedValueOnce([]);

    const component = await ArticlePage({
      params: Promise.resolve({ slug: 'french-bulldog-vs-english-bulldog' }),
    });
    render(component);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /French Bulldog vs\. English Bulldog/i,
    );
    expect(
      screen.getByRole('heading', {
        name: /French Bulldog vs\. English Bulldog: Quick Comparison/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /What Owners Who Have Lived With Both Say/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Frequently Asked Questions/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/16 to 28 lb/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /North Alabama and the Huntsville area/i }),
    ).toHaveAttribute('href', '/locations/huntsville-al');
    expect(screen.getByRole('link', { name: /choosing a healthy Bulldog puppy/i })).toHaveAttribute(
      'href',
      '/blog/choose-healthy-bulldog-puppy-health-tests',
    );
    expect(screen.getByRole('link', { name: /essential new-owner guide/i })).toHaveAttribute(
      'href',
      '/blog/ultimate-guide-for-new-bulldog-owners',
    );
    expect(screen.getByRole('link', { name: /view available puppies/i })).toHaveAttribute(
      'href',
      '/puppies',
    );
    const faqScript = document.getElementById('faq-french-bulldog-vs-english-bulldog');
    expect(faqScript).not.toBeNull();
    const faqJsonLd = JSON.parse(faqScript?.textContent ?? '{}');
    expect(faqJsonLd['@type']).toBe('FAQPage');
    expect(faqJsonLd.mainEntity).toHaveLength(4);
    expect(
      screen.getByRole('img', {
        name: /Side-by-side comparison of a Fluffy French Bulldog and an English Bulldog/i,
      }),
    ).toHaveAttribute('src', '/images/blog/french-bulldog-vs-english-bulldog.jpg');
  });

  it('renders the puppy scam guide with its FAQ schema and official sources', async () => {
    const { sanityFetch } = await import('@/sanity/lib/client');
    vi.mocked(sanityFetch).mockResolvedValueOnce([]);

    render(
      await ArticlePage({
        params: Promise.resolve({ slug: 'how-to-avoid-bulldog-puppy-scams-alabama' }),
      }),
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'How to Avoid a Bulldog Puppy Scam in Alabama',
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Alaska Airlines' })).toHaveAttribute(
      'href',
      'https://www.alaskacargo.com/petconnect/restrictions',
    );
    expect(screen.getByRole('link', { name: /puppy families/i })).toHaveAttribute(
      'href',
      '/reviews',
    );
    const schema = JSON.parse(
      document.getElementById('faq-how-to-avoid-bulldog-puppy-scams-alabama')?.textContent ?? '{}',
    );
    expect(schema.mainEntity).toHaveLength(4);
  });

  it('renders the French Bulldog color guide with its FAQ schema and sources', async () => {
    const { sanityFetch } = await import('@/sanity/lib/client');
    vi.mocked(sanityFetch).mockResolvedValueOnce([]);

    render(
      await ArticlePage({
        params: Promise.resolve({ slug: 'french-bulldog-colors-genetics-buyers-guide' }),
      }),
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'French Bulldog Colors & Genetics: What Buyers Should Know',
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'French Bulldog breed standard' })).toHaveAttribute(
      'href',
      'https://frenchbulldogclub.org/breedstandard/',
    );
    expect(screen.getByRole('link', { name: 'guide to bulldog health tests' })).toHaveAttribute(
      'href',
      '/blog/choose-healthy-bulldog-puppy-health-tests',
    );
    const schema = JSON.parse(
      document.getElementById('faq-french-bulldog-colors-genetics-buyers-guide')?.textContent ??
        '{}',
    );
    expect(schema.mainEntity).toHaveLength(4);
  });

  it('links the health test guide to the color guide', async () => {
    const { sanityFetch } = await import('@/sanity/lib/client');
    vi.mocked(sanityFetch).mockResolvedValueOnce([]);

    render(
      await ArticlePage({
        params: Promise.resolve({ slug: 'choose-healthy-bulldog-puppy-health-tests' }),
      }),
    );

    expect(screen.getByRole('link', { name: 'guide to French Bulldog colors' })).toHaveAttribute(
      'href',
      '/blog/french-bulldog-colors-genetics-buyers-guide',
    );
  });

  it('answers the carb question without citing the cat study as dog research', async () => {
    const { sanityFetch } = await import('@/sanity/lib/client');
    vi.mocked(sanityFetch).mockResolvedValueOnce([]);

    render(
      await ArticlePage({
        params: Promise.resolve({ slug: 'high-carb-commercial-dog-food-risks' }),
      }),
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Are Carbs Bad for Dogs? High-Carb Dog Food Risks',
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'another 2013 study' })).toHaveAttribute(
      'href',
      'https://pubmed.ncbi.nlm.nih.gov/23243377/',
    );
    expect(screen.queryByText(/Hewson-Hughes et al., 2011/)).not.toBeInTheDocument();
    const schema = JSON.parse(
      document.getElementById('faq-high-carb-commercial-dog-food-risks')?.textContent ?? '{}',
    );
    expect(schema.mainEntity).toHaveLength(4);
  });

  it('keeps the related links of the French vs English guide stable', async () => {
    const { sanityFetch } = await import('@/sanity/lib/client');
    vi.mocked(sanityFetch).mockResolvedValueOnce([]);

    render(
      await ArticlePage({ params: Promise.resolve({ slug: 'french-bulldog-vs-english-bulldog' }) }),
    );

    expect(screen.queryByRole('link', { name: /puppy scam/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /colors & genetics/i })).not.toBeInTheDocument();
  });

  it('uses search-focused metadata for the French vs English Bulldog guide', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: 'french-bulldog-vs-english-bulldog' }),
    });

    expect(metadata.title).toBe('French vs. English Bulldog: Weight, Drool, Energy & Quiz');
    expect(metadata.description).toMatch(/adult weight, lifespan, drooling/i);
    expect(metadata.description).toMatch(/quick breed quiz/i);
    expect(new URL(String(metadata.alternates?.canonical)).pathname).toBe(
      '/blog/french-bulldog-vs-english-bulldog',
    );
  });
});
