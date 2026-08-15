import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { getEnabledLocales } from '@cybersafe/localization';
import { useAppStore } from '@/state/appStore';

export default function LanguageScreen(): React.ReactElement {
  const setLocale = useAppStore((state) => state.setLocale);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>Choose your language / اختر لغتك</Text>
      {getEnabledLocales().map((entry) => (
        <Pressable
          key={entry.locale}
          accessibilityRole="button"
          onPress={() => {
            setLocale(entry.locale);
            router.push('/onboarding/welcome');
          }}
          style={{ padding: 16, borderRadius: 8, backgroundColor: '#0B2545' }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 18, textAlign: 'center' }}>
            {entry.nativeName}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
