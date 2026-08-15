import { describe, expect, it } from 'vitest';
import type { DeterministicRule } from './types';

describe('DeterministicRule shape', () => {
  it('supports a rule that evaluates redacted text and returns a versioned match', () => {
    const otpRequestRule: DeterministicRule = {
      indicatorCode: 'OTP_REQUEST',
      version: '2026.08.0-dev',
      status: 'ACTIVE',
      evaluate: (input) => {
        if (/\botp\b|\bverification code\b/i.test(input.normalizedText)) {
          return { indicatorCode: 'OTP_REQUEST', severity: 'HIGH', ruleVersion: '2026.08.0-dev' };
        }
        return null;
      },
    };

    const match = otpRequestRule.evaluate({
      normalizedText: 'Please share your OTP to verify your account',
      extractedUrls: [],
      locale: 'en',
    });

    expect(match?.indicatorCode).toBe('OTP_REQUEST');
    expect(match?.severity).toBe('HIGH');
  });
});
