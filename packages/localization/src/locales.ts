import type { Locale } from '@cybersafe/contracts';

export interface LocaleMetadata {
  readonly locale: Locale;
  readonly direction: 'ltr' | 'rtl';
  readonly nativeName: string;
  readonly enabled: boolean;
}

/**
 * fr is registered but disabled until product owner approves French launch
 * (master prompt #43) — the architecture must not need a code change to flip it on.
 */
export const LOCALE_METADATA: Record<Locale, LocaleMetadata> = {
  en: { locale: 'en', direction: 'ltr', nativeName: 'English', enabled: true },
  ar: { locale: 'ar', direction: 'rtl', nativeName: 'العربية', enabled: true },
  fr: { locale: 'fr', direction: 'ltr', nativeName: 'Français', enabled: false },
};

export function getEnabledLocales(): LocaleMetadata[] {
  return Object.values(LOCALE_METADATA).filter((entry) => entry.enabled);
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return LOCALE_METADATA[locale].direction;
}
