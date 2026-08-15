import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { AgeBand } from '@cybersafe/contracts';
import { useTranslation } from '@/i18n/useTranslation';
import { useAppStore } from '@/state/appStore';

/**
 * Recommended choices per SRS #47 "Screen: Age band". Exact bands remain
 * subject to safeguarding/legal validation; this field only changes content
 * presentation and must never be used for targeted advertising.
 */
const AGE_BAND_OPTIONS: { value: AgeBand; label: string }[] = [
  { value: 'UNDER_13', label: 'Under 13' },
  { value: 'AGE_13_15', label: '13–15' },
  { value: 'AGE_16_17', label: '16–17' },
  { value: 'AGE_18_24', label: '18–24' },
  { value: 'AGE_25_PLUS', label: '25+' },
  { value: 'PREFER_NOT_TO_SAY', label: 'Prefer not to say' },
];

export default function AgeBandScreen(): React.ReactElement {
  const { t } = useTranslation();
  const setAgeBand = useAppStore((state) => state.setAgeBand);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>{t('onboarding.ageBand.title')}</Text>
      <Text style={{ fontSize: 14, color: '#5A5F66' }}>{t('onboarding.ageBand.helper')}</Text>
      {AGE_BAND_OPTIONS.map((option) => (
        <Pressable
          key={option.value}
          accessibilityRole="button"
          onPress={() => {
            setAgeBand(option.value);
            router.push('/onboarding/privacy');
          }}
          style={{ padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#0B2545' }}
        >
          <Text style={{ fontSize: 16, textAlign: 'center' }}>{option.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
