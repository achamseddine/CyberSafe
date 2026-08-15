import { describe, expect, it } from 'vitest';
import { CreateAnalysisRequestSchema, RiskLevelSchema } from './analysis';
import { GuestSessionRequestSchema } from './session';

describe('RiskLevelSchema', () => {
  it('accepts only the four approved labels', () => {
    expect(RiskLevelSchema.safeParse('LOW_CONCERN').success).toBe(true);
    expect(RiskLevelSchema.safeParse('CAUTION').success).toBe(true);
    expect(RiskLevelSchema.safeParse('HIGH_RISK').success).toBe(true);
    expect(RiskLevelSchema.safeParse('INSUFFICIENT_INFORMATION').success).toBe(true);
  });

  it('rejects an absolute SAFE label', () => {
    expect(RiskLevelSchema.safeParse('SAFE').success).toBe(false);
  });
});

describe('CreateAnalysisRequestSchema', () => {
  it('requires text for TEXT input', () => {
    const result = CreateAnalysisRequestSchema.safeParse({ inputType: 'TEXT', locale: 'en' });
    expect(result.success).toBe(false);
  });

  it('accepts a valid URL submission', () => {
    const result = CreateAnalysisRequestSchema.safeParse({
      inputType: 'URL',
      url: 'https://example.com/reset-password',
      locale: 'ar',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an unsupported input type', () => {
    const result = CreateAnalysisRequestSchema.safeParse({ inputType: 'VIDEO', locale: 'en' });
    expect(result.success).toBe(false);
  });
});

describe('GuestSessionRequestSchema', () => {
  it('allows creating a guest session without an age band', () => {
    const result = GuestSessionRequestSchema.safeParse({ locale: 'en' });
    expect(result.success).toBe(true);
  });
});
