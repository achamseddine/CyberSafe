import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { getApiBaseUrl } from './config';

/**
 * Used by the onboarding/home shell to show connectivity state, never to
 * gate core guest-first flows — those must keep working even if this query
 * fails (master prompt #34, offline-first).
 */
export function useApiHealth(): UseQueryResult<boolean> {
  return useQuery({
    queryKey: ['api-health'],
    queryFn: async () => {
      const apiOrigin = new URL(getApiBaseUrl()).origin;
      const response = await fetch(`${apiOrigin}/health/live`);
      return response.ok;
    },
  });
}
