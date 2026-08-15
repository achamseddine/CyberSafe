import { useAppStore } from './appStore';

describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore.setState({ locale: null, ageBand: null, onboardingCompleted: false });
  });

  it('starts with onboarding incomplete', () => {
    expect(useAppStore.getState().onboardingCompleted).toBe(false);
  });

  it('marks onboarding complete without requiring an account', () => {
    useAppStore.getState().setLocale('en');
    useAppStore.getState().completeOnboarding();
    expect(useAppStore.getState().onboardingCompleted).toBe(true);
  });
});
