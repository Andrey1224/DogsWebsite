export type ContactChannel = {
  id: 'call' | 'sms' | 'whatsapp' | 'telegram' | 'email';
  label: string;
  href: string;
};

export type ContactCard = ContactChannel & {
  value: string;
  description: string;
};

function readEnv(name: string): string | undefined {
  const raw = process.env[name];
  if (!raw) return undefined;
  return raw.trim().replace(/^"|"$/g, '');
}

function normalizeE164(raw?: string): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.replace(/[^\d+]/g, '');
  if (!cleaned) return undefined;
  if (cleaned.startsWith('+')) return cleaned;
  return `+${cleaned}`;
}

function formatDisplayPhone(e164?: string, fallback?: string): string | undefined {
  if (!e164) return fallback;
  const match = e164.match(/^\+1(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `+1 (${match[1]}) ${match[2]}-${match[3]}`;
  }
  return e164;
}

function buildWhatsappLink(raw?: string, fallback?: string): string | undefined {
  const cleaned = raw?.replace(/\D/g, '');
  if (cleaned) {
    return `https://wa.me/${cleaned}`;
  }
  if (fallback) return fallback;
  return undefined;
}

function buildTelegramLink(
  username?: string,
  fallback?: string,
): { handle?: string; link?: string } {
  if (!username) {
    return { handle: undefined, link: fallback };
  }
  const handle = username.startsWith('@') ? username.slice(1) : username;
  return {
    handle,
    link: `https://t.me/${handle}`,
  };
}

function buildInstagramLink(raw?: string, fallback?: string): string | undefined {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const handle = trimmed.startsWith('@') ? trimmed.slice(1) : trimmed;
  return `https://instagram.com/${handle}`;
}

function normalizeInstagramHandle(raw?: string, fallback?: string): string | undefined {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    const withoutProtocol = trimmed.replace(/^https?:\/\/(www\.)?/i, '');
    const handle = withoutProtocol.replace(/^instagram\.com\//i, '').replace(/\/+$/, '');
    return handle || fallback;
  }
  return trimmed.startsWith('@') ? trimmed.slice(1) : trimmed;
}

const DEFAULTS = {
  phone: {
    display: '+1 (772) 777-9757',
    e164: '+17727779757',
  },
  // Extra line: SMS and WhatsApp only, no calls.
  secondaryPhone: {
    display: '+1 (772) 404-4470',
    e164: '+17724044470',
  },
  email: {
    address: 'mosss73@myyahoo.com',
  },
  whatsapp: {
    link: 'https://wa.me/17727779757',
  },
  telegram: {
    handle: 'exoticbulldoglevel',
    link: 'https://t.me/exoticbulldoglevel',
  },
  instagram: {
    handle: 'exoticbulldoglegacy',
    link: 'https://www.instagram.com/exoticbulldoglegacy/',
  },
} as const;

// Telegram's public handle has not been confirmed as correct (the previous value looked like the
// same typo pattern the Instagram handle had). Rather than publish a possibly-wrong link, Telegram
// is omitted from CONTACT_CHANNELS/social surfaces until a real @handle is confirmed.
export const TELEGRAM_CONFIRMED = false;

const envPhoneRaw = readEnv('NEXT_PUBLIC_CONTACT_PHONE');
const envPhoneE164 = normalizeE164(envPhoneRaw);
const phoneDisplay = formatDisplayPhone(envPhoneE164, envPhoneRaw) ?? DEFAULTS.phone.display;
const phoneE164 = envPhoneE164 ?? DEFAULTS.phone.e164;

const emailAddress = readEnv('NEXT_PUBLIC_CONTACT_EMAIL') ?? DEFAULTS.email.address;
// WhatsApp always follows the main number, so a stale env value cannot bring back an old one.
const whatsAppLink = buildWhatsappLink(phoneE164, DEFAULTS.whatsapp.link);
const telegramDetails = buildTelegramLink(
  readEnv('NEXT_PUBLIC_TELEGRAM_USERNAME'),
  DEFAULTS.telegram.link,
);
const instagramRaw = readEnv('NEXT_PUBLIC_INSTAGRAM_USERNAME');
const instagramLink = buildInstagramLink(instagramRaw, DEFAULTS.instagram.link);
const instagramHandle = normalizeInstagramHandle(instagramRaw, DEFAULTS.instagram.handle);

export const CONTACT_DETAILS = {
  phone: {
    display: phoneDisplay,
    e164: phoneE164,
  },
  secondaryPhone: DEFAULTS.secondaryPhone,
  email: {
    address: emailAddress,
  },
  whatsapp: {
    link: whatsAppLink ?? DEFAULTS.whatsapp.link,
  },
  telegram: {
    handle: telegramDetails.handle ?? DEFAULTS.telegram.handle,
    link: telegramDetails.link ?? DEFAULTS.telegram.link,
  },
  instagram: {
    handle: instagramHandle ?? DEFAULTS.instagram.handle,
    link: instagramLink ?? DEFAULTS.instagram.link,
  },
} as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  { id: 'call', label: 'Call', href: `tel:${CONTACT_DETAILS.phone.e164}` },
  { id: 'sms', label: 'Text', href: `sms:${CONTACT_DETAILS.phone.e164}` },
  { id: 'whatsapp', label: 'WhatsApp', href: CONTACT_DETAILS.whatsapp.link },
  ...(TELEGRAM_CONFIRMED
    ? [{ id: 'telegram' as const, label: 'Telegram', href: CONTACT_DETAILS.telegram.link }]
    : []),
  { id: 'email', label: 'Email', href: `mailto:${CONTACT_DETAILS.email.address}` },
];

export const CONTACT_CARDS: ContactCard[] = [
  {
    id: 'call',
    label: 'Call or text',
    value: CONTACT_DETAILS.phone.display,
    href: `tel:${CONTACT_DETAILS.phone.e164}`,
    description:
      'Our main number for questions, visits, video calls, and pickup or delivery plans.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: CONTACT_DETAILS.phone.display,
    href: CONTACT_DETAILS.whatsapp.link,
    description: `Message us for puppy photos and videos. You can also text or WhatsApp our second line, ${CONTACT_DETAILS.secondaryPhone.display}.`,
  },
  ...(TELEGRAM_CONFIRMED
    ? [
        {
          id: 'telegram' as const,
          label: 'Telegram',
          value: `@${CONTACT_DETAILS.telegram.handle}`,
          href: CONTACT_DETAILS.telegram.link,
          description: 'Message us on Telegram with quick questions.',
        },
      ]
    : []),
  {
    id: 'email',
    label: 'Email',
    value: CONTACT_DETAILS.email.address,
    href: `mailto:${CONTACT_DETAILS.email.address}`,
    description: 'Detailed questions, vet references, and contract requests.',
  },
];

export const CONTACT_COPY = {
  crisp: {
    welcome:
      'Hi there! Tell us about the bulldog you’re looking for and we’ll share photos, pricing, and timelines.',
    offline: `We’re away right now. Call, text, or WhatsApp us at ${CONTACT_DETAILS.phone.display}.`,
  },
};
