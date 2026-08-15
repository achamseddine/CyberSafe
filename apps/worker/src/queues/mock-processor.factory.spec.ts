import { MOCK_PROCESSORS } from './mock-processor.factory';
import { QUEUE_NAMES } from './queue-names';

describe('MOCK_PROCESSORS', () => {
  it('creates exactly one processor class per registered queue', () => {
    expect(MOCK_PROCESSORS).toHaveLength(QUEUE_NAMES.length);
  });

  it('gives each processor class a distinct, traceable name', () => {
    const names = MOCK_PROCESSORS.map((processor) => processor.name);
    expect(new Set(names).size).toBe(names.length);
  });
});
