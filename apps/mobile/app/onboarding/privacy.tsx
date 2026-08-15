import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from '@/i18n/useTranslation';
import { useAppStore } from '@/state/appStore';

export default function PrivacyScreen(): React.ReactElement {
  const { t } = useTranslation();
  const completeOnboarding = useAppStore((state) => state.completeOnboarding);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>{t('onboarding.privacy.title')}</Text>
      <Text style={{ fontSize: 16 }}>{t('onboarding.privacy.body')}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          completeOnboarding();
          router.replace('/(tabs)/home');
        }}
        style={{ padding: 16, borderRadius: 8, backgroundColor: '#0B2545' }}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 18, textAlign: 'center' }}>
          Continue as Guest
        </Text>
      </Pressable>
    </View>
  );
}
