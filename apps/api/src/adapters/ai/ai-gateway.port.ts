export const AI_GATEWAY_PORT = Symbol('AI_GATEWAY_PORT');

export interface AiStructuredExplanationRequest {
  readonly redactedText: string;
  readonly deterministicIndicatorCodes: readonly string[];
  readonly locale: string;
}

export interface AiStructuredExplanationResponse {
  readonly modelRef: string;
  readonly promptTemplateVersion: string;
  readonly suggestedRiskLevel: 'LOW_CONCERN' | 'CAUTION' | 'HIGH_RISK' | 'INSUFFICIENT_INFORMATION';
  readonly reasons: readonly string[];
}

/**
 * Backend-only boundary in front of any AI provider. Never called with a raw
 * user-controlled URL for the model to fetch — it only ever receives redacted
 * text and indicator codes already extracted by the deterministic pipeline
 * (master prompt #11, #24: the model must not perform arbitrary HTTP requests).
 */
export interface AiGatewayPort {
  explain(request: AiStructuredExplanationRequest): Promise<AiStructuredExplanationResponse>;
}
