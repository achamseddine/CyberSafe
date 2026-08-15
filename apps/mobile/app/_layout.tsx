import { useEffect } from 'react';
import { I18nManager } from 'react-native';
import { Stack } from 'expo-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { getDirection } from '@cybersafe/localization';
import { queryClient } from '@/api/queryClient';
import { useAppStore } from '@/state/appStore';

/**
 * RTL is applied from the first screen, not retrofitted later (CODEX_README
 * #13). react-native's I18nManager flip only takes effect after a reload on
 * native platforms; on web the `dir` attribute below is enough.
 */
function useRtlSync(): void {
  const locale = useAppStore((state) => state.locale);

  useEffect(() => {
    if (!locale) return;
    const shouldBeRtl = getDirection(locale) === 'rtl';
    if (I18nManager.isRTL !== shouldBeRtl) {
      I18nManager.allowRTL(shouldBeRtl);
      I18nManager.forceRTL(shouldBeRtl);
    }
  }, [locale]);
}

export default function RootLayout(): React.ReactElement {
  useRtlSync();

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }} />
    </QueryClientProvider>
  );
}
