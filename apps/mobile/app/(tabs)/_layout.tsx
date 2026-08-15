import { Tabs } from 'expo-router';
import { useTranslation } from '@/i18n/useTranslation';

/**
 * Only Home ships a real screen at Milestone 0. Learn/Alerts/Profile are
 * registered here as placeholders because the dynamic Home experience
 * manifest and their backing content APIs are Milestone 1+ work
 * (master prompt #38) — routes exist so navigation doesn't need to change
 * shape later, but the screens themselves say so plainly.
 */
export default function TabsLayout(): React.ReactElement {
  const { t } = useTranslation();

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="home"
        options={{ title: t('home.checkSomething.title').split(' ')[0] ?? 'Home' }}
      />
      <Tabs.Screen name="learn" options={{ title: t('home.learn.title') }} />
      <Tabs.Screen name="alerts" options={{ title: 'Alerts' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
