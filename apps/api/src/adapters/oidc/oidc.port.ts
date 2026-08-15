export const PUBLIC_OIDC_PORT = Symbol('PUBLIC_OIDC_PORT');
export const STAFF_OIDC_PORT = Symbol('STAFF_OIDC_PORT');

export interface VerifiedIdentity {
  readonly subject: string;
  readonly email?: string;
  readonly emailVerified?: boolean;
  readonly mfaPresent?: boolean;
}

export interface OidcPort {
  verifyAuthorizationCode(
    code: string,
    codeVerifier: string,
    redirectUri: string,
  ): Promise<VerifiedIdentity>;
}
