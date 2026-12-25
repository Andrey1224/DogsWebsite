import { describe, expect, it } from 'vitest';

import { describeVisitSource, parseVisitSource, readVisitSource } from './visit-source';

const SITE = 'https://exoticbulldoglegacy.com';
const describeVisit = (path: string, referrer = '') =>
  describeVisitSource(readVisitSource(`${SITE}${path}`, referrer));

describe('visit source', () => {
  it.each([
    ['/?utm_source=google&utm_medium=organic&utm_campaign=gbp', '', 'Google Business Profile'],
    ['/?utm_source=facebook&utm_medium=social&utm_campaign=fb_page&fbclid=x', '', 'Facebook page'],
    ['/?utm_source=instagram&utm_medium=social&utm_campaign=ig_bio', '', 'Instagram profile'],
    ['/?utm_source=chatgpt.com', '', 'chatgpt.com'],
    ['/?utm_source=news&utm_campaign=spring', '', 'news (spring)'],
    ['/puppies', 'https://www.google.com/', 'Google search'],
    ['/?fbclid=x', 'https://l.instagram.com/', 'Instagram'],
    ['/?fbclid=x', '', 'Facebook'],
    ['/', 'https://notgoogle.com/', 'notgoogle.com'],
    ['/', `${SITE}/puppies`, 'Direct visit or unknown'],
    ['/?utm_campaign=constructor', '', 'Direct visit or unknown'],
  ])('describes %s from "%s" as %s', (path, referrer, expected) => {
    expect(describeVisit(path, referrer)).toBe(expected);
  });

  it('keeps only the name of a click identifier and no other query values', () => {
    const source = readVisitSource(`${SITE}/puppies?gclid=secret&email=a@b.co`, '');
    expect(source).toMatchObject({ click_id: 'gclid', landing_path: '/puppies' });
    expect(JSON.stringify(source)).not.toMatch(/secret|a@b\.co/);
  });

  it('drops unsafe values but keeps the rest', () => {
    const value = JSON.stringify({ utm_source: '<b>x</b>', referrer: 'bing.com', extra: 1 });
    expect(parseVisitSource(value)).toEqual({ referrer: 'bing.com' });
  });

  it.each([undefined, '', 'not json', 'null', '[]', 'x'.repeat(1001)])(
    'returns null for %s',
    (value) => {
      expect(parseVisitSource(value)).toBeNull();
    },
  );
});
