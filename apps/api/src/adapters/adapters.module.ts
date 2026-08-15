import { Module } from '@nestjs/common';
import { AI_GATEWAY_PORT } from './ai/ai-gateway.port';
import { MockAiGatewayAdapter } from './ai/mock-ai-gateway.adapter';
import { OCR_PORT } from './ocr/ocr.port';
import { MockOcrAdapter } from './ocr/mock-ocr.adapter';
import { REPUTATION_PORT } from './reputation/reputation.port';
import { MockReputationAdapter } from './reputation/mock-reputation.adapter';
import { PUBLIC_OIDC_PORT, STAFF_OIDC_PORT } from './oidc/oidc.port';
import { MockOidcAdapter } from './oidc/mock-oidc.adapter';
import { PUSH_PORT } from './push/push.port';
import { MockPushAdapter } from './push/mock-push.adapter';

/**
 * Milestone 0 wires every external integration behind its port interface with
 * the mock implementation selected in .env.example (AI_PROVIDER=mock,
 * REPUTATION_PROVIDER=disabled, OCR_PROVIDER=mock). Real provider adapters are
 * added in later milestones behind the same DI tokens so no domain module
 * needs to change (master prompt #37, #43).
 */
@Module({
  providers: [
    { provide: AI_GATEWAY_PORT, useClass: MockAiGatewayAdapter },
    { provide: OCR_PORT, useClass: MockOcrAdapter },
    { provide: REPUTATION_PORT, useClass: MockReputationAdapter },
    { provide: PUBLIC_OIDC_PORT, useClass: MockOidcAdapter },
    { provide: STAFF_OIDC_PORT, useClass: MockOidcAdapter },
    { provide: PUSH_PORT, useClass: MockPushAdapter },
  ],
  exports: [
    AI_GATEWAY_PORT,
    OCR_PORT,
    REPUTATION_PORT,
    PUBLIC_OIDC_PORT,
    STAFF_OIDC_PORT,
    PUSH_PORT,
  ],
})
export class AdaptersModule {}
