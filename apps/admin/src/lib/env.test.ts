import { afterEach, describe, expect, it, vi } from 'vitest';
import { getApiBaseUrl, getPublicApiHealthUrl } from './env';

describe('getApiBaseUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('falls back to the local API when unset', () => {
    expect(getApiBaseUrl()).toBe('http://localhost:3000/api/admin/v1');
  });

  it('derives the health check URL from the configured API origin', () => {
    expect(getPublicApiHealthUrl()).toBe('http://localhost:3000/health/live');
  });
});
