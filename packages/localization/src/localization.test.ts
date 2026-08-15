import { describe, expect, it } from 'vitest';
import { getDirection, getEnabledLocales, translate, TRANSLATIONS } from './index';

describe('locale metadata', () => {
  it('marks Arabic as RTL and English as LTR', () => {
    expect(getDirection('ar')).toBe('rtl');
    expect(getDirection('en')).toBe('ltr');
  });

  it('only enables en/ar at MVP, keeping fr registered for later', () => {
    const enabled = getEnabledLocales().map((entry) => entry.locale);
    expect(enabled.sort()).toEqual(['ar', 'en']);
  });
});

describe('translation resources', () => {
  it('has matching keys across en and ar so no locale silently falls back', () => {
    expect(Object.keys(TRANSLATIONS.en).sort()).toEqual(Object.keys(TRANSLATIONS.ar).sort());
  });

  it('falls back to English for an unknown key gracefully', () => {
    expect(translate('ar', 'app.name')).toBe('سايبر سيف لبنان');
  });
});
