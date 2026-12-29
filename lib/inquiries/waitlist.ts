export const WAITLIST_PATH = '/waitlist';

export const WAITLIST_BREEDS = [
  { value: 'french', label: 'French Bulldog' },
  { value: 'english', label: 'English Bulldog' },
  { value: 'either', label: 'Either breed' },
] as const;

export type WaitlistBreed = (typeof WAITLIST_BREEDS)[number]['value'];

/** Leaves room for the breed line within the inquiry message limit. */
export const WAITLIST_NOTE_MAX_LENGTH = 1000;

export function parseWaitlistBreed(value: unknown): WaitlistBreed | undefined {
  return WAITLIST_BREEDS.find((breed) => breed.value === value)?.value;
}

/** The breeder reads waitlist requests as ordinary inquiries, so the first line says what they are. */
export function buildWaitlistMessage(breed: WaitlistBreed, note?: string): string {
  const label = WAITLIST_BREEDS.find(({ value }) => value === breed)?.label;
  const trimmedNote = note?.trim();
  return `Waitlist request: ${label}${trimmedNote ? `\n\n${trimmedNote}` : ''}`;
}
