import { create } from 'zustand';
import type { AgeBand, Locale } from '@cybersafe/contracts';

/**
 * Local, non-secret UI state only (SRS #32): selected locale, onboarding
 * progress and age band. Refresh/access tokens and any guest session
 * credential belong in Expo SecureStore, never in this store, once auth
 * lands in Milestone 1.
 */
interface AppState {
  locale: Locale | null;
  ageBand: AgeBand | null;
  onboardingCompleted: boolean;
  setLocale: (locale: Locale) => void;
  setAgeBand: (ageBand: AgeBand) => void;
  completeOnboarding: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  locale: null,
  ageBand: null,
  onboardingCompleted: false,
  setLocale: (locale) => set({ locale }),
  setAgeBand: (ageBand) => set({ ageBand }),
  completeOnboarding: () => set({ onboardingCompleted: true }),
}));
