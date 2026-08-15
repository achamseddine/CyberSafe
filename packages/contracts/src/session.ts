import { z } from 'zod';
import { AgeBandSchema, LocaleSchema } from './common';

export const GuestSessionRequestSchema = z.object({
  locale: LocaleSchema,
  ageBand: AgeBandSchema.optional(),
});
export type GuestSessionRequest = z.infer<typeof GuestSessionRequestSchema>;

export const GuestSessionResponseSchema = z.object({
  sessionId: z.string().uuid(),
  publicId: z.string().uuid(),
  locale: LocaleSchema,
  expiresAt: z.string(),
});
export type GuestSessionResponse = z.infer<typeof GuestSessionResponseSchema>;
