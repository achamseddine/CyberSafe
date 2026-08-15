import type { RiskLevel } from '@cybersafe/contracts';

/**
 * A versioned deterministic rule, stored as data in the backend (never hardcoded
 * in the mobile client) per master prompt #10. The rule lifecycle
 * (DRAFT -> SIMULATED -> SECURITY_REVIEWED -> APPROVED -> ACTIVE -> RETIRED)
 * is enforced by the RiskRuleModule/ContentModule in apps/api, not by this package.
 * This package only defines the shared shapes both the API and its tests use.
 */
export type RuleLifecycleStatus =
  'DRAFT' | 'SIMULATED' | 'SECURITY_REVIEWED' | 'APPROVED' | 'ACTIVE' | 'RETIRED';

export interface RuleEvaluationInput {
  readonly normalizedText: string;
  readonly extractedUrls: readonly string[];
  readonly locale: string;
}

export interface RuleMatch {
  readonly indicatorCode: string;
  readonly severity: 'LOW' | 'MEDIUM' | 'HIGH';
  readonly ruleVersion: string;
}

export interface DeterministicRule {
  readonly indicatorCode: string;
  readonly version: string;
  readonly status: RuleLifecycleStatus;
  evaluate(input: RuleEvaluationInput): RuleMatch | null;
}

export interface PolicyCombinerResult {
  readonly riskLevel: RiskLevel;
  readonly matches: readonly RuleMatch[];
}
