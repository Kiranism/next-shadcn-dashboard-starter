'use client';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

import {
  ActivityFeed,
  ChannelBars,
  Delta,
  GoalRing,
  IconChip,
  kpis,
  Sparkline,
  TopProducts
} from './widgets';

// The overview tiles that render straight away. The four streamed ones (revenue, weekly
// visitors, devices, recent sales) live in area-graph, bar-graph, pie-graph and recent-sales.

type KpiKey = (typeof kpis)[number]['key'];

export function KpiTile({
  kpiKey,
  bars,
  className
}: {
  kpiKey: KpiKey;
  /** Bars fill the tile under the number instead of a small sparkline beside it */
  bars?: boolean;
  className?: string;
}) {
  const kpi = kpis.find((k) => k.key === kpiKey)!;
  return (
    <Card className={cn('justify-between', className)}>
      <CardHeader>
        <CardDescription className='flex items-center gap-2'>
          <IconChip icon={kpi.icon} className='size-7' />
          {kpi.label}
        </CardDescription>
        <CardAction>
          <Delta value={kpi.delta} />
        </CardAction>
      </CardHeader>
      {bars ? (
        <CardContent className='flex flex-1 flex-col gap-3'>
          <div className='flex items-baseline gap-2'>
            <span className='text-2xl font-semibold tracking-tight tabular-nums'>{kpi.value}</span>
            <span className='text-muted-foreground text-xs'>{kpi.hint}</span>
          </div>
          <Sparkline data={kpi.spark} type='bar' className='h-auto min-h-16 flex-1' />
        </CardContent>
      ) : (
        <CardContent className='flex items-end justify-between gap-4'>
          <div className='flex flex-col'>
            <span className='text-2xl font-semibold tracking-tight tabular-nums'>{kpi.value}</span>
            <span className='text-muted-foreground text-xs'>{kpi.hint}</span>
          </div>
          <Sparkline data={kpi.spark} className='h-10 w-24' />
        </CardContent>
      )}
    </Card>
  );
}

export function GoalTile() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quarterly goal</CardTitle>
        <CardDescription>$250k target</CardDescription>
      </CardHeader>
      <CardContent className='flex items-center gap-4'>
        <GoalRing value={72} className='max-w-24' />
        <p className='text-muted-foreground text-sm'>
          <span className='text-foreground font-medium'>$180k</span> booked, 24 days left.
        </p>
      </CardContent>
    </Card>
  );
}

export function ChannelsTile({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Traffic by channel</CardTitle>
        <CardDescription>Last 30 days</CardDescription>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col justify-center'>
        <ChannelBars />
      </CardContent>
    </Card>
  );
}

export function ActivityTile() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity</CardTitle>
        <CardDescription>Last 24 hours</CardDescription>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col justify-center'>
        <ActivityFeed />
      </CardContent>
    </Card>
  );
}

export function TopProductsTile() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top products</CardTitle>
        <CardDescription>Units sold this month</CardDescription>
      </CardHeader>
      <CardContent>
        <TopProducts />
      </CardContent>
    </Card>
  );
}
