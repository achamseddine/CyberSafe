import en from './resources/en/common.json';
import ar from './resources/ar/common.json';

export * from './locales';

export type TranslationKey = keyof typeof en;

export const TRANSLATIONS: Record<'en' | 'ar', Record<string, string>> = {
  en,
  ar,
};

export function translate(locale: 'en' | 'ar', key: TranslationKey): string {
  return TRANSLATIONS[locale][key] ?? TRANSLATIONS.en[key] ?? key;
}
