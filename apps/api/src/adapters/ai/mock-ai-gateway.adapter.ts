import { Injectable } from '@nestjs/common';
import type {
  AiGatewayPort,
  AiStructuredExplanationRequest,
  AiStructuredExplanationResponse,
} from './ai-gateway.port';

/**
 * Deterministic, offline mock so the full pipeline runs without a paid AI
 * provider (master prompt #37, CODEX_README "First milestone"). It never
 * downgrades a deterministic high-risk signal, matching the real policy
 * combiner contract it stands in for.
 */
@Injectable()
export class MockAiGatewayAdapter implements AiGatewayPort {
  async explain(request: AiStructuredExplanationRequest): Promise<AiStructuredExplanationResponse> {
    const hasHighSeverityIndicator = request.deterministicIndicatorCodes.length > 0;
    return {
      modelRef: 'mock-model',
      promptTemplateVersion: 'mock-v1',
      suggestedRiskLevel: hasHighSeverityIndicator ? 'CAUTION' : 'LOW_CONCERN',
      reasons: hasHighSeverityIndicator
        ? ['Deterministic rules flagged indicators that warrant a closer look.']
        : ['No deterministic indicators were matched in this mock evaluation.'],
    };
  }
}
