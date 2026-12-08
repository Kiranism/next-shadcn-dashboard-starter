'use client';

import Link from 'next/link';
import { GoBackButton } from '@/components/go-back-button';
import { Icons } from '@/components/icons';
import { StatusPage } from '@/components/status-page';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// The copy and actions for each full-page state, shared by the route files
// (not-found.tsx, error.tsx, maintenance), access fallbacks and the Elements showcase.

const dashboardLink = (
  <Link href='/dashboard/overview' className={cn(buttonVariants())}>
    Back to dashboard
  </Link>
);

export function NotFoundState({
  title = 'Page not found',
  description = 'The page you’re looking for doesn’t exist or has moved. Check the address, or head back to the dashboard.',
  className
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <StatusPage
      className={className}
      code='404'
      title={title}
      description={description}
      actions={
        <>
          <GoBackButton />
          {dashboardLink}
        </>
      }
    />
  );
}

export function ErrorState({
  digest,
  onRetry,
  retrying = false,
  className
}: {
  /** Next's server error digest: matches the server log entry, safe to show users */
  digest?: string;
  onRetry?: () => void;
  retrying?: boolean;
  className?: string;
}) {
  return (
    <StatusPage
      className={className}
      code='500'
      title='Something went wrong'
      description='An unexpected error stopped this page from loading. Try again, and if it keeps happening, contact support.'
      actions={
        <>
          {onRetry && (
            <Button onClick={onRetry} disabled={retrying}>
              {retrying && <Icons.spinner className='animate-spin' />}
              {retrying ? 'Retrying…' : 'Try again'}
            </Button>
          )}
          <Link href='/dashboard/overview' className={cn(buttonVariants({ variant: 'outline' }))}>
            Back to dashboard
          </Link>
        </>
      }
      footer={
        digest && (
          <p className='text-muted-foreground text-xs'>
            Error ID: <span className='font-mono'>{digest}</span>
          </p>
        )
      }
    />
  );
}

export function ForbiddenState({ className }: { className?: string }) {
  return (
    <StatusPage
      className={className}
      code='403'
      title='Access restricted'
      description='You don’t have permission to view this page. Ask a workspace admin to grant you access.'
      actions={
        <>
          <GoBackButton />
          {dashboardLink}
        </>
      }
    />
  );
}

export function MaintenanceState({ className }: { className?: string }) {
  return (
    <StatusPage
      className={className}
      icon={<Icons.settings />}
      title='Down for scheduled maintenance'
      description='We’re upgrading the dashboard to make it faster. It’ll be back shortly, and nothing you saved is affected.'
      actions={
        <Button variant='outline' onClick={() => window.location.reload()}>
          Check again
        </Button>
      }
      footer={<p className='text-muted-foreground text-xs'>Usually takes under 30 minutes.</p>}
    />
  );
}
