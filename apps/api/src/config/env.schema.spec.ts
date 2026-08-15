import { validateEnv } from './env.schema';

const baseValidConfig = {
  DATABASE_URL: 'postgresql://cybersafe:cybersafe@localhost:5432/cybersafe',
  REDIS_URL: 'redis://localhost:6379',
  OBJECT_STORAGE_ENDPOINT: 'http://localhost:9000',
  OBJECT_STORAGE_BUCKET_QUARANTINE: 'cybersafe-quarantine',
  OBJECT_STORAGE_BUCKET_ADMIN: 'cybersafe-admin-source',
  OBJECT_STORAGE_ACCESS_KEY: 'test-access-key',
  OBJECT_STORAGE_SECRET_KEY: 'test-secret-key',
  PUBLIC_OIDC_ISSUER: 'https://idp.example/',
  PUBLIC_OIDC_CLIENT_ID: 'cybersafe-mobile',
  STAFF_OIDC_ISSUER: 'https://staff-idp.example/',
  STAFF_OIDC_CLIENT_ID: 'cybersafe-admin',
};

describe('validateEnv', () => {
  it('accepts a fully populated valid configuration and applies safe defaults', () => {
    const env = validateEnv(baseValidConfig);
    expect(env.AI_PROVIDER).toBe('mock');
    expect(env.API_PORT).toBe(3000);
    expect(env.NODE_ENV).toBe('development');
  });

  it('fails fast when a required variable is missing', () => {
    const { DATABASE_URL: _omit, ...withoutDatabaseUrl } = baseValidConfig;
    expect(() => validateEnv(withoutDatabaseUrl)).toThrow(/DATABASE_URL/);
  });

  it('rejects an unknown AI provider instead of silently accepting it', () => {
    expect(() => validateEnv({ ...baseValidConfig, AI_PROVIDER: 'unapproved-provider' })).toThrow();
  });
});
