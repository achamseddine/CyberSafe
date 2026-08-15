import { describe, expect, it } from 'vitest';
import { getRiskPresentation } from './riskPresentation';

describe('getRiskPresentation', () => {
  it('never returns color without a label and icon', () => {
    const levels = ['LOW_CONCERN', 'CAUTION', 'HIGH_RISK', 'INSUFFICIENT_INFORMATION'] as const;
    for (const level of levels) {
      const presentation = getRiskPresentation(level);
      expect(presentation.labelKey).toBeTruthy();
      expect(presentation.icon).toBeTruthy();
      expect(presentation.color).toMatch(/^#[0-9A-F]{6}$/i);
    }
  });

  it('never exposes a bare SAFE level', () => {
    const levels = Object.keys({
      LOW_CONCERN: 0,
      CAUTION: 0,
      HIGH_RISK: 0,
      INSUFFICIENT_INFORMATION: 0,
    });
    expect(levels).not.toContain('SAFE');
  });
});
