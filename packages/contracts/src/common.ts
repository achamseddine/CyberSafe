import { z } from 'zod';

export const LocaleSchema = z.enum(['en', 'ar', 'fr']);
export type Locale = z.infer<typeof LocaleSchema>;

/**
 * MVP ships en/ar only; fr is reserved so the schema does not need to change
 * when French is approved for launch (master prompt #29, #43).
 */
export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'ar'];

export const AgeBandSchema = z.enum([
  'UNDER_13',
  'AGE_13_15',
  'AGE_16_17',
  'AGE_18_24',
  'AGE_25_PLUS',
  'PREFER_NOT_TO_SAY',
]);
export type AgeBand = z.infer<typeof AgeBandSchema>;

export const ApiErrorSchema = z.object({
  requestId: z.string(),
  code: z.string(),
  message: z.string(),
});
export type ApiError = z.infer<typeof ApiErrorSchema>;

export function envelope<T extends z.ZodTypeAny>(dataSchema: T) {
  return z.object({
    requestId: z.string(),
    data: dataSchema,
  });
}
