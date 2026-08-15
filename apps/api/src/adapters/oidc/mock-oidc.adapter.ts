import { Injectable, UnauthorizedException } from '@nestjs/common';
import type { OidcPort, VerifiedIdentity } from './oidc.port';

/**
 * Local-dev-only stand-in for the real OIDC Authorization Code + PKCE flow
 * (master prompt #6). Never enabled outside development/test — the real
 * provider identity/audience/issuer decisions remain product-owner-approved
 * configuration (master prompt #43).
 */
@Injectable()
export class MockOidcAdapter implements OidcPort {
  async verifyAuthorizationCode(code: string): Promise<VerifiedIdentity> {
    if (!code || code === 'invalid') {
      throw new UnauthorizedException('Invalid authorization code');
    }
    return {
      subject: `mock-subject-${code}`,
      email: undefined,
      emailVerified: false,
      mfaPresent: false,
    };
  }
}
