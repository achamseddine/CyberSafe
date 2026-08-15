import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from '@/i18n/useTranslation';

export default function WelcomeScreen(): React.ReactElement {
  const { t } = useTranslation();

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>{t('onboarding.welcome.title')}</Text>
      <Text style={{ fontSize: 16 }}>{t('onboarding.welcome.body')}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/onboarding/age-band')}
        style={{ padding: 16, borderRadius: 8, backgroundColor: '#0B2545' }}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 18, textAlign: 'center' }}>Continue</Text>
      </Pressable>
    </View>
  );
}
