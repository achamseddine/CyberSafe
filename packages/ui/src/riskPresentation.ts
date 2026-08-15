import type { RiskLevel } from '@cybersafe/contracts';

/**
 * Risk results must never be communicated with color alone (SRS #64 / master prompt #29).
 * Every consumer (mobile, admin, notifications) should render label + icon + color together
 * from this single source of truth so the mapping cannot drift between surfaces.
 */
export interface RiskPresentation {
  readonly level: RiskLevel;
  readonly labelKey: string;
  readonly icon: 'shield-check' | 'alert-triangle' | 'shield-alert' | 'help-circle';
  readonly color: string;
  readonly contrastTextColor: string;
}

const RISK_PRESENTATION: Record<RiskLevel, RiskPresentation> = {
  LOW_CONCERN: {
    level: 'LOW_CONCERN',
    labelKey: 'risk.lowConcern.label',
    icon: 'shield-check',
    color: '#1E7A3F',
    contrastTextColor: '#FFFFFF',
  },
  CAUTION: {
    level: 'CAUTION',
    labelKey: 'risk.caution.label',
    icon: 'alert-triangle',
    color: '#B5760A',
    contrastTextColor: '#FFFFFF',
  },
  HIGH_RISK: {
    level: 'HIGH_RISK',
    labelKey: 'risk.highRisk.label',
    icon: 'shield-alert',
    color: '#B3261E',
    contrastTextColor: '#FFFFFF',
  },
  INSUFFICIENT_INFORMATION: {
    level: 'INSUFFICIENT_INFORMATION',
    labelKey: 'risk.insufficientInformation.label',
    icon: 'help-circle',
    color: '#5A5F66',
    contrastTextColor: '#FFFFFF',
  },
};

export function getRiskPresentation(level: RiskLevel): RiskPresentation {
  return RISK_PRESENTATION[level];
}
