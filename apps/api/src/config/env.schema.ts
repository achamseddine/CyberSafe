import { z } from 'zod';

/**
 * Every environment variable the API depends on is validated at boot. An invalid
 * or missing value fails fast instead of surfacing as an obscure runtime error
 * later (ASVS 5.x configuration hardening, master prompt #30).
 */
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  API_PORT: z.coerce.number().int().positive().default(3000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),

  DATABASE_URL: z.string().min(1),
  REDIS_URL: z.string().min(1),

  OBJECT_STORAGE_ENDPOINT: z.string().min(1),
  OBJECT_STORAGE_BUCKET_QUARANTINE: z.string().min(1),
  OBJECT_STORAGE_BUCKET_ADMIN: z.string().min(1),
  OBJECT_STORAGE_ACCESS_KEY: z.string().min(1),
  OBJECT_STORAGE_SECRET_KEY: z.string().min(1),

  PUBLIC_OIDC_ISSUER: z.string().min(1),
  PUBLIC_OIDC_CLIENT_ID: z.string().min(1),
  STAFF_OIDC_ISSUER: z.string().min(1),
  STAFF_OIDC_CLIENT_ID: z.string().min(1),

  AI_PROVIDER: z.enum(['mock', 'openai', 'anthropic']).default('mock'),
  AI_MODEL: z.string().default('mock-model'),
  AI_API_KEY: z.string().default('CHANGE_ME'),
  EMBEDDING_MODEL: z.string().default('CHANGE_ME'),

  REPUTATION_PROVIDER: z.enum(['disabled', 'mock', 'google-safe-browsing']).default('disabled'),
  REPUTATION_API_KEY: z.string().default('CHANGE_ME'),

  OCR_PROVIDER: z.enum(['mock', 'tesseract', 'cloud-vision']).default('mock'),

  MALWARE_SCANNER_HOST: z.string().default('clamav'),
  MALWARE_SCANNER_PORT: z.coerce.number().int().positive().default(3310),

  ANALYSIS_RAW_UPLOAD_TTL_MINUTES: z.coerce.number().int().positive().default(10),
  CHAT_RETENTION_DAYS: z.coerce.number().int().positive().default(30),
  GUEST_SESSION_TTL_DAYS: z.coerce.number().int().positive().default(30),

  RATE_LIMIT_ANALYSIS_PER_HOUR: z.coerce.number().int().positive().default(30),
  RATE_LIMIT_IMAGE_ANALYSIS_PER_HOUR: z.coerce.number().int().positive().default(15),
  RATE_LIMIT_CHAT_PER_HOUR: z.coerce.number().int().positive().default(60),

  OTEL_EXPORTER_OTLP_ENDPOINT: z.string().optional(),
  OTEL_SERVICE_NAME: z.string().default('cybersafe-api'),
  SENTRY_DSN: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): Env {
  const parsed = envSchema.safeParse(config);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${issues}`);
  }
  return parsed.data;
}
