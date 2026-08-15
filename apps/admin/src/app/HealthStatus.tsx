'use client';

import { useEffect, useState } from 'react';
import { getPublicApiHealthUrl } from '../lib/env';

type ConnectivityState = 'checking' | 'reachable' | 'unreachable';

export function HealthStatus(): React.ReactElement {
  const [state, setState] = useState<ConnectivityState>('checking');

  useEffect(() => {
    let cancelled = false;
    fetch(getPublicApiHealthUrl())
      .then((response) => {
        if (!cancelled) setState(response.ok ? 'reachable' : 'unreachable');
      })
      .catch(() => {
        if (!cancelled) setState('unreachable');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const label: Record<ConnectivityState, string> = {
    checking: 'Checking API connectivity…',
    reachable: 'API reachable',
    unreachable: 'API unreachable — start the local stack with docker compose',
  };

  return (
    <p role="status" aria-live="polite">
      {label[state]}
    </p>
  );
}
