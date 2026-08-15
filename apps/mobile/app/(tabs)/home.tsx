import { ScrollView, Text, View } from 'react-native';
import { useTranslation } from '@/i18n/useTranslation';
import { useApiHealth } from '@/api/useApiHealth';

/**
 * Placeholder Home. The real Home is server-driven through
 * GET /experience/home (master prompt #8) starting Milestone 1 — this screen
 * intentionally does not hardcode cards, alerts or featured content, only
 * the always-available guest-first entry points and a connectivity check.
 */
export default function HomeScreen(): React.ReactElement {
  const { t } = useTranslation();
  const health = useApiHealth();

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>{t('app.name')}</Text>
      <Text accessibilityRole="text">
        {health.isLoading
          ? 'Checking connection…'
          : health.data
            ? 'Connected to CyberSafe services'
            : t('common.offline.body')}
      </Text>
      <View style={{ gap: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '500' }}>{t('home.checkSomething.title')}</Text>
        <Text style={{ fontSize: 18, fontWeight: '500' }}>{t('home.cyberBuddy.title')}</Text>
        <Text style={{ fontSize: 18, fontWeight: '500' }}>{t('home.somethingHappened.title')}</Text>
        <Text style={{ fontSize: 18, fontWeight: '500' }}>{t('home.learn.title')}</Text>
      </View>
    </ScrollView>
  );
}
