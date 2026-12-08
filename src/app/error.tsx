'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';
import { ErrorState } from '@/components/status-states';

// Errors outside the dashboard (landing, auth). global-error.tsx covers the root layout itself.
export default function RootError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <main className='flex min-h-dvh items-center justify-center p-6'>
      <ErrorState digest={error.digest} onRetry={reset} />
    </main>
  );
}
