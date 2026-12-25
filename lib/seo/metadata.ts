import type { Metadata } from 'next';

import { getSiteUrl } from '@/lib/utils/env';
import { resolveLocalImage } from '@/lib/utils/images';

type ImageInput =
  | string
  | {
      url: string;
      alt?: string;
      width?: number;
      height?: number;
    };

export type SeoOptions = {
  /**
   * Page-specific title. The global template is applied automatically.
   */
  title: string;
  /**
   * Short summary displayed in SERP snippets and cards.
   */
  description: string;
  /**
   * Relative path or absolute URL for canonical references.
   */
  path?: string;
  /**
   * Optional hero image for Open Graph / Twitter cards.
   */
  image?: ImageInput;
  /**
   * Allow opting out of indexing for draft/system pages.
   */
  noIndex?: boolean;
  /**
   * OpenGraph type.
   */
  ogType?: 'website' | 'article';
};

const SITE_NAME = 'Exotic Bulldog Legacy';
const DEFAULT_DESCRIPTION =
  'Health-first French & English bulldog breeding in Alabama with transparent pedigrees, concierge ownership support, and secure deposit flows.';
const DEFAULT_IMAGE = '/images/home/hero/litter-grass-trio.webp';

const META_DESCRIPTION_MAX_LENGTH = 160;
const META_DESCRIPTION_MIN_SENTENCE_LENGTH = 100;

/**
 * Shortens free-form text for `<meta name="description">`. Prefers to stop after a full sentence;
 * otherwise cuts between words and adds an ellipsis. The result never exceeds 160 characters.
 */
export function truncateMetaDescription(text: string): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= META_DESCRIPTION_MAX_LENGTH) return normalized;

  // One extra character shows whether the limit falls exactly on a word or sentence end.
  const window = normalized.slice(0, META_DESCRIPTION_MAX_LENGTH + 1);
  const sentence = window.match(/^.*[.!?](?= )/)?.[0];
  if (sentence && sentence.length >= META_DESCRIPTION_MIN_SENTENCE_LENGTH) return sentence;

  const room = normalized.slice(0, META_DESCRIPTION_MAX_LENGTH);
  const lastSpace = room.lastIndexOf(' ');
  const words = lastSpace > 0 ? room.slice(0, lastSpace) : room.slice(0, -1);
  return `${words.replace(/[\s,;:.!?–—-]+$/, '')}…`;
}

function resolveImage(image?: ImageInput) {
  if (!image) {
    return {
      url: DEFAULT_IMAGE,
      alt: 'French and English bulldogs from Exotic Bulldog Legacy',
    };
  }

  if (typeof image === 'string') {
    return { url: resolveLocalImage(image, DEFAULT_IMAGE) };
  }

  return {
    ...image,
    url: resolveLocalImage(image.url, DEFAULT_IMAGE),
  };
}

export function getDefaultMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: SITE_NAME,
      template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteUrl,
      siteName: SITE_NAME,
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      images: [resolveImage()],
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      images: [resolveImage().url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
  ogType,
}: SeoOptions): Metadata {
  const siteUrl = getSiteUrl();
  const resolvedImage = resolveImage(image);
  const canonical = path
    ? new URL(path.startsWith('/') ? path : `/${path}`, siteUrl).toString()
    : siteUrl;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: ogType ?? 'website',
      url: canonical,
      title,
      description,
      siteName: SITE_NAME,
      images: [resolvedImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [resolvedImage.url],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : undefined,
  };
}
