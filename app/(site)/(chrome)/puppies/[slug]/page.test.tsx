import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import PuppyDetailPage, { generateMetadata } from './page';
import { notFound } from 'next/navigation';
import { getPuppiesWithRelations, getPuppyBySlug } from '@/lib/supabase/queries';
import { getPuppyReservationState } from '@/lib/reservations/state';

// Mock dependencies
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
  useRouter: vi.fn(),
}));

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} alt={props.alt} />,
}));

// Mock Supabase queries
vi.mock('@/lib/supabase/queries', () => ({
  getPuppyBySlug: vi.fn(),
  getPuppiesWithRelations: vi.fn(),
}));

// Mock Reservation State
vi.mock('@/lib/reservations/state', () => ({
  getPuppyReservationState: vi.fn(),
}));

// Mock Stripe Deposit Configuration
vi.mock('@/lib/payments/stripe-deposit', () => ({
  getStripeDepositAmountDollars: vi.fn().mockReturnValue(300),
}));

// Mock complex child components to simplify integration test
vi.mock('@/components/puppy-gallery', () => ({
  PuppyGallery: () => <div data-testid="puppy-gallery">Gallery</div>,
}));

vi.mock('@/components/analytics/puppy-view-tracker', () => ({
  PuppyViewTracker: () => <div data-testid="puppy-view-tracker" />,
}));

vi.mock('@/components/puppy-detail/stats-grid', () => ({
  StatsGrid: ({ weight }: { weight: string }) => <div data-testid="stats-grid">{weight}</div>,
}));

vi.mock('@/components/puppy-detail/parent-card', () => ({
  ParentCard: ({ name, role }: { name: string; role: string }) => (
    <div data-testid={`parent-card-${role}`}>{name}</div>
  ),
}));

vi.mock('./reserve-button', () => ({
  ReserveButton: ({ puppySlug }: { puppySlug: string }) => (
    <button data-testid="reserve-button" data-puppy-slug={puppySlug}>
      Reserve
    </button>
  ),
}));

describe('PuppyDetailPage', () => {
  const mockPuppy = {
    id: 'puppy-1',
    slug: 'duddy',
    name: 'Duddy',
    status: 'available',
    price_usd: 4500,
    birth_date: '2024-01-01',
    photo_urls: ['/img1.jpg'],
    description: 'A cute puppy',
    breed: 'french_bulldog',
    sex: 'Male',
    color: 'Blue',
    weight_oz: 40,
    litter_id: 'litter-1',
    parents: {
      sire: { name: 'SireDog', photo_urls: ['/sire.jpg'], breed: 'french_bulldog' },
      dam: { name: 'DamDog', photo_urls: ['/dam.jpg'], breed: 'french_bulldog' },
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders puppy details when found', async () => {
    (getPuppyReservationState as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      puppy: mockPuppy,
      canReserve: true,
      reservationBlocked: false,
    });
    (getPuppiesWithRelations as unknown as ReturnType<typeof vi.fn>).mockResolvedValue([mockPuppy]);

    const params = Promise.resolve({ slug: 'duddy' });
    const Page = await PuppyDetailPage({ params });

    render(Page);

    // Use heading to be specific (Duddy appears in breadcrumbs too)
    expect(screen.getByRole('heading', { name: 'Duddy' })).toBeInTheDocument();
    expect(screen.getByText('$4,500')).toBeInTheDocument();
    expect(screen.getByText('A cute puppy')).toBeInTheDocument();

    // Check child components rendered
    expect(screen.getByTestId('puppy-gallery')).toBeInTheDocument();
    expect(screen.getByTestId('puppy-view-tracker')).toBeInTheDocument();
    expect(screen.getByTestId('stats-grid')).toHaveTextContent(/^2\.5 lb$/);
    expect(screen.getByText('Reserve')).toBeInTheDocument();
    expect(screen.getByTestId('reserve-button')).toHaveAttribute('data-puppy-slug', mockPuppy.slug);
    expect(
      screen.getByText(/Go-home timing will be confirmed after the required age/i),
    ).toBeInTheDocument();
  });

  it('calls notFound when puppy is not returned', async () => {
    (getPuppyReservationState as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(null);

    const params = Promise.resolve({ slug: 'missing-puppy' });

    await expect(PuppyDetailPage({ params })).rejects.toThrow('NEXT_NOT_FOUND');
    expect(notFound).toHaveBeenCalled();
  });

  it('renders lineage section correctly', async () => {
    (getPuppyReservationState as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      puppy: mockPuppy,
    });
    (getPuppiesWithRelations as unknown as ReturnType<typeof vi.fn>).mockResolvedValue([mockPuppy]);

    const params = Promise.resolve({ slug: 'duddy' });
    const Page = await PuppyDetailPage({ params });
    render(Page);

    expect(screen.getByTestId('parent-card-sire')).toHaveTextContent('SireDog');
    expect(screen.getByTestId('parent-card-dam')).toHaveTextContent('DamDog');
  });

  it('renders related puppies', async () => {
    const relatedPuppy = {
      ...mockPuppy,
      id: 'puppy-2',
      name: 'Brother',
      slug: 'brother',
    };

    (getPuppyReservationState as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      puppy: mockPuppy,
    });
    // Mock returning the main puppy + a related one
    (getPuppiesWithRelations as unknown as ReturnType<typeof vi.fn>).mockResolvedValue([
      mockPuppy,
      relatedPuppy,
    ]);

    const params = Promise.resolve({ slug: 'duddy' });
    const Page = await PuppyDetailPage({ params });
    render(Page);

    expect(screen.getByRole('heading', { name: 'You may also love' })).toBeInTheDocument();
  });
});

describe('generateMetadata', () => {
  async function metadataFor(description: string | null) {
    vi.mocked(getPuppyBySlug).mockResolvedValue({
      slug: 'duddy',
      name: 'Duddy',
      breed: 'french_bulldog',
      description,
    } as unknown as Awaited<ReturnType<typeof getPuppyBySlug>>);
    return generateMetadata({ params: Promise.resolve({ slug: 'duddy' }) });
  }

  it('keeps a short description unchanged', async () => {
    const metadata = await metadataFor('A cute puppy who loves naps.');
    expect(metadata.description).toBe('A cute puppy who loves naps.');
  });

  it('keeps a description of exactly 160 characters', async () => {
    const text = `${'word '.repeat(31)}words`;
    expect(text).toHaveLength(160);
    expect((await metadataFor(text)).description).toBe(text);
  });

  it('cuts a long description between words, within 160 characters', async () => {
    const text = 'playful gentle curious bulldog '.repeat(20).trim();
    const { description } = await metadataFor(text);

    expect(description!.length).toBeLessThanOrEqual(160);
    expect(description!.length).toBeGreaterThan(130);
    expect(description).toMatch(/[a-z]…$/);
    const kept = description!.slice(0, -1);
    expect(text.startsWith(`${kept} `)).toBe(true);
  });

  it('ends on a full sentence when one fits', async () => {
    const first =
      'Duddy is a calm blue French Bulldog who loves people, naps on the couch, and short walks around the yard with his littermates.';
    const { description } = await metadataFor(`${first} ${'He is growing well. '.repeat(20)}`);

    expect(description!.startsWith(first)).toBe(true);
    expect(description!.length).toBeLessThanOrEqual(160);
    expect(description).toMatch(/\.$/);
  });

  it('collapses line breaks', async () => {
    expect((await metadataFor('Line one.\n\nLine two.')).description).toBe('Line one. Line two.');
  });

  it('shortens only the meta description, not social cards, title, or URL', async () => {
    const text = 'playful gentle curious bulldog '.repeat(20).trim();
    const metadata = await metadataFor(text);

    expect(metadata.title).toBe('Duddy');
    expect(metadata.openGraph?.description).toBe(text);
    expect(metadata.twitter?.description).toBe(text);
    expect(String(metadata.alternates?.canonical)).toMatch(/\/puppies\/duddy$/);
  });

  it('uses the fallback text when there is no description', async () => {
    expect((await metadataFor(null)).description).toMatch(/^Learn more about Duddy/);
  });
});
