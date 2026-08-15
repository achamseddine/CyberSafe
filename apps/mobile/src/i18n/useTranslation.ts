import { useCallback } from 'react';
import { translate, type TranslationKey } from '@cybersafe/localization';
import { useAppStore } from '../state/appStore';

/**
 * Thin wrapper so screens never import @cybersafe/localization directly —
 * this is the one seam that would need to change if a heavier i18n runtime
 * (e.g. i18next) replaces the lightweight resource lookup later.
 */
export function useTranslation(): { t: (key: TranslationKey) => string; locale: 'en' | 'ar' } {
  const locale = useAppStore((state) => state.locale);
  const resolvedLocale = locale === 'ar' ? 'ar' : 'en';

  const t = useCallback((key: TranslationKey) => translate(resolvedLocale, key), [resolvedLocale]);

  return { t, locale: resolvedLocale };
}
