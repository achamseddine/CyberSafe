import { z } from 'zod';

export const HealthStatusSchema = z.enum(['ok', 'degraded', 'down']);
export type HealthStatus = z.infer<typeof HealthStatusSchema>;

export const HealthCheckResponseSchema = z.object({
  status: HealthStatusSchema,
  service: z.string(),
  version: z.string(),
  timestamp: z.string(),
  dependencies: z
    .array(
      z.object({
        name: z.string(),
        status: HealthStatusSchema,
      }),
    )
    .optional(),
});
export type HealthCheckResponse = z.infer<typeof HealthCheckResponseSchema>;
