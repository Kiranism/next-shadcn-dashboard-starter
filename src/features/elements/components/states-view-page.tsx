'use client';

import Link from 'next/link';
import { toast } from 'sonner';
import { Icons } from '@/components/icons';
import PageContainer from '@/components/layout/page-container';
import {
  ErrorState,
  ForbiddenState,
  MaintenanceState,
  NotFoundState
} from '@/components/status-states';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { cn } from '@/lib/utils';

const PAGES = [
  {
    title: 'Not found',
    file: 'app/not-found.tsx, app/dashboard/not-found.tsx',
    href: '/dashboard/this-page-does-not-exist',
    state: <NotFoundState />
  },
  {
    title: 'Something went wrong',
    file: 'app/dashboard/error.tsx, app/error.tsx',
    state: <ErrorState digest='4183057621' onRetry={() => toast.info('Retrying…')} />
  },
  {
    title: 'Access restricted',
    file: 'PageContainer access={false}',
    state: <ForbiddenState />
  },
  {
    title: 'Maintenance',
    file: 'app/maintenance/page.tsx',
    href: '/maintenance',
    state: <MaintenanceState />
  }
];

const demo = () => toast.info('Demo action');

export default function StatesViewPage() {
  return (
    <PageContainer
      pageTitle='Error & Empty States'
      pageDescription='The full-page states and empty states used across the dashboard. Built on shadcn’s Empty component.'
    >
      <div className='flex flex-col gap-10'>
        <section className='flex flex-col gap-4'>
          <h3 className='text-lg font-medium'>Full-page states</h3>
          <div className='grid gap-4 lg:grid-cols-2'>
            {PAGES.map((page) => (
              <Card key={page.title}>
                <CardHeader>
                  <CardTitle>{page.title}</CardTitle>
                  <CardDescription className='font-mono text-xs'>{page.file}</CardDescription>
                  {page.href && (
                    <CardAction>
                      <Link
                        href={page.href}
                        className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}
                      >
                        Open page
                        <Icons.externalLink />
                      </Link>
                    </CardAction>
                  )}
                </CardHeader>
                <CardContent>
                  <div className='bg-background rounded-lg border px-4 py-10'>{page.state}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className='flex flex-col gap-4'>
          <h3 className='text-lg font-medium'>Empty states</h3>
          <div className='grid gap-4 md:grid-cols-2'>
            <Empty className='border'>
              <EmptyHeader>
                <EmptyMedia variant='icon'>
                  <Icons.product />
                </EmptyMedia>
                <EmptyTitle>No products yet</EmptyTitle>
                <EmptyDescription>
                  Add your first product to start tracking inventory and sales.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent className='flex-row justify-center'>
                <Link href='/dashboard/product/new' className={cn(buttonVariants({ size: 'sm' }))}>
                  <Icons.add />
                  Add product
                </Link>
                <Button variant='outline' size='sm' onClick={demo}>
                  <Icons.upload />
                  Import CSV
                </Button>
              </EmptyContent>
            </Empty>

            <Empty className='border'>
              <EmptyHeader>
                <EmptyMedia variant='icon'>
                  <Icons.search />
                </EmptyMedia>
                <EmptyTitle>No results for “wireless”</EmptyTitle>
                <EmptyDescription>
                  Try a different keyword, or clear the filters to see everything.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button variant='outline' size='sm' onClick={demo}>
                  Clear filters
                </Button>
              </EmptyContent>
            </Empty>

            <Empty className='border'>
              <EmptyHeader>
                <EmptyMedia variant='icon'>
                  <Icons.checks />
                </EmptyMedia>
                <EmptyTitle>You’re all caught up</EmptyTitle>
                <EmptyDescription>No open tasks assigned to you. Enjoy the quiet.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Link
                  href='/dashboard/kanban'
                  className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
                >
                  Open the board
                  <Icons.arrowRight />
                </Link>
              </EmptyContent>
            </Empty>

            <Empty className='border'>
              <EmptyHeader>
                <EmptyMedia variant='icon'>
                  <Icons.teams />
                </EmptyMedia>
                <EmptyTitle>Invite your team</EmptyTitle>
                <EmptyDescription>
                  Workspaces work best together. Invite people to share projects and dashboards.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size='sm' onClick={demo}>
                  <Icons.send />
                  Send invites
                </Button>
              </EmptyContent>
            </Empty>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
