import { Injectable } from '@nestjs/common';
import type { ReputationPort, ReputationVerdict } from './reputation.port';

/**
 * REPUTATION_PROVIDER=disabled by default (.env.example). Returning UNKNOWN
 * ensures the policy combiner treats reputation evidence as missing rather
 * than fabricating a "clean" result (master prompt #34).
 */
@Injectable()
export class MockReputationAdapter implements ReputationPort {
  async lookup(_normalizedDomain: string): Promise<ReputationVerdict> {
    return 'UNKNOWN';
  }
}
