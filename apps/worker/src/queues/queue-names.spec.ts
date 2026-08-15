import { QUEUE_NAMES } from './queue-names';

describe('QUEUE_NAMES', () => {
  it('registers every queue required by master prompt #27', () => {
    expect([...QUEUE_NAMES].sort()).toEqual(
      [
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
      ].sort(),
    );
  });

  it('has no duplicate queue names', () => {
    expect(new Set(QUEUE_NAMES).size).toBe(QUEUE_NAMES.length);
  });
});
