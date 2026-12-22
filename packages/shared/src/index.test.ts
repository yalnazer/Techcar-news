import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, isSupportedLocale, SUPPORTED_LOCALES } from './index.js';

describe('locale helpers', () => {
  it('defaults to Arabic (ar)', () => {
    expect(DEFAULT_LOCALE).toBe('ar');
    expect(SUPPORTED_LOCALES).toEqual(['ar', 'en']);
  });

  it('recognizes supported locales only', () => {
    expect(isSupportedLocale('ar')).toBe(true);
    expect(isSupportedLocale('en')).toBe(true);
    expect(isSupportedLocale('fr')).toBe(false);
  });
});
