/**
 * Every queue named in master prompt #27. Registered here as a single source
 * of truth so apps/api (producer) and apps/worker (consumer) cannot drift.
 */
export const QUEUE_NAMES = [
  'analysis',
  'ocr',
  'reputation',
  'embedding',
  'notification',
  'content-publish',
  'source-ingestion',
  'threat-clustering',
  'ai-proposals',
  'freshness-review',
  'retention-delete',
  'analytics-rollup',
] as const;

export type QueueName = (typeof QUEUE_NAMES)[number];

export const DEFAULT_JOB_OPTIONS = {
  attempts: 3,
  backoff: { type: 'exponential' as const, delay: 5_000 },
  removeOnComplete: { age: 3600 },
  removeOnFail: { age: 86_400 },
};
