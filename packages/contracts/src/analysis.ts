import { z } from 'zod';
import { LocaleSchema } from './common';

/**
 * Only these four labels may ever be surfaced. LOW_CONCERN is intentionally not
 * "SAFE" — the platform never claims a definitive guarantee (master prompt #9).
 */
export const RiskLevelSchema = z.enum([
  'LOW_CONCERN',
  'CAUTION',
  'HIGH_RISK',
  'INSUFFICIENT_INFORMATION',
]);
export type RiskLevel = z.infer<typeof RiskLevelSchema>;

export const ConfidenceBandSchema = z.enum(['LOW', 'MEDIUM', 'HIGH']);
export type ConfidenceBand = z.infer<typeof ConfidenceBandSchema>;

export const AnalysisInputTypeSchema = z.enum(['TEXT', 'URL', 'IMAGE']);
export type AnalysisInputType = z.infer<typeof AnalysisInputTypeSchema>;

export const AnalysisStatusSchema = z.enum([
  'RECEIVED',
  'QUEUED',
  'PROCESSING',
  'COMPLETED',
  'FAILED',
  'REJECTED',
]);
export type AnalysisStatus = z.infer<typeof AnalysisStatusSchema>;

export const CreateAnalysisRequestSchema = z.discriminatedUnion('inputType', [
  z.object({
    inputType: z.literal('TEXT'),
    text: z.string().min(1).max(10_000),
    locale: LocaleSchema,
  }),
  z.object({
    inputType: z.literal('URL'),
    url: z.string().url().max(2048),
    locale: LocaleSchema,
  }),
  z.object({
    inputType: z.literal('IMAGE'),
    locale: LocaleSchema,
  }),
]);
export type CreateAnalysisRequest = z.infer<typeof CreateAnalysisRequestSchema>;

export const AnalysisIndicatorSchema = z.object({
  indicatorCode: z.string(),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH']),
  source: z.enum(['RULE', 'REPUTATION', 'AI']),
});
export type AnalysisIndicator = z.infer<typeof AnalysisIndicatorSchema>;

export const AnalysisResultSchema = z.object({
  id: z.string().uuid(),
  status: AnalysisStatusSchema,
  riskLevel: RiskLevelSchema.nullable(),
  confidenceBand: ConfidenceBandSchema.nullable(),
  summary: z.string().nullable(),
  reasons: z.array(z.string()).max(5),
  indicators: z.array(AnalysisIndicatorSchema),
  recommendedActions: z.array(z.string()),
  limitationsNotice: z.string(),
  createdAt: z.string(),
  completedAt: z.string().nullable(),
});
export type AnalysisResult = z.infer<typeof AnalysisResultSchema>;

export const AnalysisFeedbackSchema = z.object({
  rating: z.enum(['HELPFUL', 'NOT_HELPFUL', 'INCORRECT', 'CONFIRMED_SCAM']),
  comment: z.string().max(2000).optional(),
});
export type AnalysisFeedback = z.infer<typeof AnalysisFeedbackSchema>;
