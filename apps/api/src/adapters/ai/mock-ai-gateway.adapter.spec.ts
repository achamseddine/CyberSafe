import { MockAiGatewayAdapter } from './mock-ai-gateway.adapter';

describe('MockAiGatewayAdapter', () => {
  it('never returns HIGH_RISK on its own — only the deterministic policy combiner may do that', async () => {
    const adapter = new MockAiGatewayAdapter();
    const result = await adapter.explain({
      redactedText: 'sample',
      deterministicIndicatorCodes: ['OTP_REQUEST'],
      locale: 'en',
    });
    expect(result.suggestedRiskLevel).not.toBe('HIGH_RISK');
  });

  it('reports which prompt template version produced the explanation', async () => {
    const adapter = new MockAiGatewayAdapter();
    const result = await adapter.explain({
      redactedText: 'sample',
      deterministicIndicatorCodes: [],
      locale: 'en',
    });
    expect(result.promptTemplateVersion).toBe('mock-v1');
  });
});
