'use client';

import * as Sentry from '@sentry/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useTransition } from 'react';
import PageContainer from '@/components/layout/page-container';
import { ErrorState } from '@/components/status-states';

// Catches render errors in any dashboard page and keeps the sidebar and header around it.
export default function DashboardError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  // Refetch server components, then re-render the segment
  const retry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <PageContainer>
      <ErrorState className='py-16' digest={error.digest} onRetry={retry} retrying={isPending} />
    </PageContainer>
  );
}
