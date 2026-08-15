import { Redirect } from 'expo-router';
import { useAppStore } from '@/state/appStore';

/**
 * Splash/entry redirect. Guest-first (master prompt #6): there is no
 * mandatory sign-in gate here, only a one-time onboarding pass.
 */
export default function Index(): React.ReactElement {
  const onboardingCompleted = useAppStore((state) => state.onboardingCompleted);

  if (!onboardingCompleted) {
    return <Redirect href="/onboarding/language" />;
  }
  return <Redirect href="/(tabs)/home" />;
}
