'use client';

import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Pie,
  PieChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  XAxis
} from 'recharts';

import { Icons } from '@/components/icons';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@/components/ui/chart';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';

// ---------- data ----------

const revenueByRange = {
  '7d': [
    { label: 'Mon', revenue: 1840 },
    { label: 'Tue', revenue: 2310 },
    { label: 'Wed', revenue: 1980 },
    { label: 'Thu', revenue: 2760 },
    { label: 'Fri', revenue: 3120 },
    { label: 'Sat', revenue: 2540 },
    { label: 'Sun', revenue: 2890 }
  ],
  '30d': Array.from({ length: 30 }, (_, i) => ({
    label: `${i + 1}`,
    revenue: Math.round(1800 + Math.sin(i / 3) * 520 + i * 42 + ((i * 37) % 11) * 40)
  })),
  '12m': [
    { label: 'Jan', revenue: 18200 },
    { label: 'Feb', revenue: 21400 },
    { label: 'Mar', revenue: 19800 },
    { label: 'Apr', revenue: 24600 },
    { label: 'May', revenue: 23100 },
    { label: 'Jun', revenue: 27900 },
    { label: 'Jul', revenue: 26300 },
    { label: 'Aug', revenue: 31200 },
    { label: 'Sep', revenue: 29800 },
    { label: 'Oct', revenue: 34500 },
    { label: 'Nov', revenue: 38100 },
    { label: 'Dec', revenue: 41700 }
  ]
};
export type Range = keyof typeof revenueByRange;

const rangeTotals: Record<Range, { value: string; delta: number }> = {
  '7d': { value: '$17,440', delta: 8.2 },
  '30d': { value: '$71,906', delta: 12.5 },
  '12m': { value: '$336,600', delta: 24.1 }
};

export const kpis = [
  {
    key: 'customers',
    short: 'Customers',
    label: 'New customers',
    value: '1,234',
    delta: -2.4,
    hint: 'vs. last month',
    icon: Icons.teams,
    spark: [42, 38, 45, 40, 36, 39, 34, 37, 33, 35, 31, 32]
  },
  {
    key: 'accounts',
    short: 'Accounts',
    label: 'Active accounts',
    value: '45,678',
    delta: 12.5,
    hint: 'vs. last month',
    icon: Icons.user,
    spark: [20, 24, 23, 28, 30, 29, 34, 36, 35, 40, 43, 46]
  },
  {
    key: 'orders',
    short: 'Orders',
    label: 'Orders',
    value: '3,921',
    delta: 6.1,
    hint: 'vs. last month',
    icon: Icons.product,
    spark: [30, 32, 29, 35, 34, 38, 37, 41, 39, 43, 42, 45]
  },
  {
    key: 'conversion',
    short: 'Conversion',
    label: 'Conversion',
    value: '4.5%',
    delta: 0.8,
    hint: 'vs. last month',
    icon: Icons.trendingUp,
    spark: [3.1, 3.4, 3.3, 3.6, 3.8, 3.7, 3.9, 4.1, 4.0, 4.3, 4.4, 4.5]
  }
];

const channels = [
  { name: 'Organic search', value: 38, visitors: '12.4k' },
  { name: 'Direct', value: 24, visitors: '7.8k' },
  { name: 'Social', value: 18, visitors: '5.9k' },
  { name: 'Referral', value: 12, visitors: '3.9k' },
  { name: 'Email', value: 8, visitors: '2.6k' }
];

const devices = [
  { device: 'desktop', visitors: 5420, fill: 'var(--color-desktop)' },
  { device: 'mobile', visitors: 3890, fill: 'var(--color-mobile)' },
  { device: 'tablet', visitors: 1210, fill: 'var(--color-tablet)' }
];
const deviceConfig = {
  visitors: { label: 'Visitors' },
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  tablet: { label: 'Tablet', color: 'var(--chart-3)' }
} satisfies ChartConfig;

const weekly = [
  { day: 'Mon', new: 120, returning: 210 },
  { day: 'Tue', new: 160, returning: 240 },
  { day: 'Wed', new: 140, returning: 220 },
  { day: 'Thu', new: 190, returning: 280 },
  { day: 'Fri', new: 230, returning: 300 },
  { day: 'Sat', new: 170, returning: 190 },
  { day: 'Sun', new: 150, returning: 180 }
];
const weeklyConfig = {
  new: { label: 'New', color: 'var(--chart-1)' },
  returning: { label: 'Returning', color: 'var(--chart-2)' }
} satisfies ChartConfig;

const sales = [
  { name: 'Olivia Martin', email: 'olivia.martin@email.com', amount: '+$1,999.00' },
  { name: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '+$39.00' },
  { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: '+$299.00' },
  { name: 'William Kim', email: 'will@email.com', amount: '+$99.00' },
  { name: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '+$39.00' }
];

const activity = [
  { icon: Icons.creditCard, text: 'Payout of $12,400 sent', time: '2m ago' },
  { icon: Icons.teams, text: '18 new team invites accepted', time: '1h ago' },
  { icon: Icons.product, text: 'Low stock: Wireless Headphones', time: '3h ago' },
  { icon: Icons.badgeCheck, text: 'Quarterly report published', time: 'Yesterday' }
];

const topProducts = [
  { name: 'Wireless Headphones', sold: 1204, share: 86 },
  { name: 'Smart Watch S2', sold: 932, share: 67 },
  { name: 'Ergo Desk Chair', sold: 611, share: 44 },
  { name: 'USB-C Dock', sold: 408, share: 29 }
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

// ---------- small pieces ----------

export function Delta({ value, className }: { value: number; className?: string }) {
  const up = value >= 0;
  return (
    <Badge
      variant='outline'
      className={cn('gap-1 tabular-nums', !up && 'text-destructive', className)}
    >
      {up ? <Icons.trendingUp /> : <Icons.trendingDown />}
      {up ? '+' : ''}
      {value}%
    </Badge>
  );
}

export function IconChip({
  icon: Icon,
  className
}: {
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg',
        className
      )}
    >
      <Icon className='size-4' />
    </span>
  );
}

const sparkConfig = { v: { label: 'Value', color: 'var(--chart-1)' } } satisfies ChartConfig;

export function Sparkline({
  data,
  type = 'area',
  className
}: {
  data: number[];
  type?: 'area' | 'bar';
  className?: string;
}) {
  const points = data.map((v, i) => ({ i, v }));
  const id = `spark-${data.join('-').slice(0, 24)}`;
  return (
    <ChartContainer config={sparkConfig} className={cn('aspect-auto h-10 w-full', className)}>
      {type === 'bar' ? (
        // Past periods faded, the current one in full colour: two series on one stack,
        // each zero where the other has the value
        <BarChart
          data={points.map(({ i, v }) => ({
            i,
            past: i < points.length - 1 ? v : 0,
            now: i === points.length - 1 ? v : 0
          }))}
          margin={{ top: 2, right: 0, bottom: 0, left: 0 }}
        >
          <Bar dataKey='past' stackId='v' fill='var(--color-v)' fillOpacity={0.35} radius={2} />
          <Bar dataKey='now' stackId='v' fill='var(--color-v)' radius={2} />
        </BarChart>
      ) : (
        <AreaChart data={points} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={id} x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='var(--color-v)' stopOpacity={0.35} />
              <stop offset='100%' stopColor='var(--color-v)' stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            dataKey='v'
            type='monotone'
            stroke='var(--color-v)'
            strokeWidth={2}
            fill={`url(#${id})`}
            isAnimationActive={false}
          />
        </AreaChart>
      )}
    </ChartContainer>
  );
}

const revenueConfig = {
  revenue: { label: 'Revenue', color: 'var(--chart-1)' }
} satisfies ChartConfig;

export function RangeToggle({
  value,
  onChange,
  className
}: {
  value: Range;
  onChange: (range: Range) => void;
  className?: string;
}) {
  return (
    <ToggleGroup
      variant='outline'
      size='sm'
      spacing={0}
      value={[value]}
      onValueChange={(next) => next[0] && onChange(next[0] as Range)}
      className={className}
    >
      <ToggleGroupItem value='7d'>7D</ToggleGroupItem>
      <ToggleGroupItem value='30d'>30D</ToggleGroupItem>
      <ToggleGroupItem value='12m'>12M</ToggleGroupItem>
    </ToggleGroup>
  );
}

export function RevenueChart({
  range,
  className,
  axis = true
}: {
  range: Range;
  className?: string;
  axis?: boolean;
}) {
  return (
    <ChartContainer config={revenueConfig} className={cn('aspect-auto w-full', className)}>
      <AreaChart data={revenueByRange[range]} margin={{ top: 8, right: 4, bottom: 0, left: 4 }}>
        <defs>
          <linearGradient id='lab-revenue' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='var(--color-revenue)' stopOpacity={0.4} />
            <stop offset='100%' stopColor='var(--color-revenue)' stopOpacity={0} />
          </linearGradient>
        </defs>
        {axis && <CartesianGrid vertical={false} strokeDasharray='3 3' />}
        {axis && (
          <XAxis dataKey='label' tickLine={false} axisLine={false} tickMargin={8} minTickGap={24} />
        )}
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator='line' />} />
        <Area
          dataKey='revenue'
          type='monotone'
          stroke='var(--color-revenue)'
          strokeWidth={2}
          fill='url(#lab-revenue)'
        />
      </AreaChart>
    </ChartContainer>
  );
}

/** Revenue headline + range toggle + chart, sharing one range state. */
export function RevenuePanel({
  chartClassName,
  size = 'default',
  axis = true
}: {
  chartClassName?: string;
  size?: 'default' | 'hero';
  axis?: boolean;
}) {
  const [range, setRange] = useState<Range>('12m');
  const total = rangeTotals[range];
  return (
    <div className='flex flex-1 flex-col gap-4'>
      <div className='flex flex-wrap items-start justify-between gap-3'>
        <div className='flex flex-col gap-1'>
          <span className='text-muted-foreground text-sm'>Total revenue</span>
          <div className='flex flex-wrap items-center gap-2'>
            <span
              className={cn(
                'font-semibold tracking-tight tabular-nums',
                size === 'hero' ? 'text-4xl md:text-5xl' : 'text-3xl'
              )}
            >
              {total.value}
            </span>
            <Delta value={total.delta} />
          </div>
        </div>
        <RangeToggle value={range} onChange={setRange} />
      </div>
      <RevenueChart range={range} className={chartClassName} axis={axis} />
    </div>
  );
}

export function GoalRing({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('relative mx-auto aspect-square w-full max-w-40', className)}>
      <ChartContainer
        config={{ goal: { label: 'Goal', color: 'var(--chart-1)' } }}
        className='aspect-square w-full'
      >
        <RadialBarChart
          data={[{ goal: value, fill: 'var(--color-goal)' }]}
          innerRadius='78%'
          outerRadius='100%'
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type='number' domain={[0, 100]} tick={false} />
          <RadialBar dataKey='goal' background={{ fill: 'var(--muted)' }} cornerRadius={99} />
        </RadialBarChart>
      </ChartContainer>
      <div className='absolute inset-0 flex flex-col items-center justify-center'>
        <span className='text-2xl font-semibold tabular-nums'>{value}%</span>
        <span className='text-muted-foreground text-xs'>of target</span>
      </div>
    </div>
  );
}

export function ChannelBars() {
  return (
    <ul className='flex flex-col gap-3'>
      {channels.map((c) => (
        <li key={c.name} className='flex flex-col gap-1.5'>
          <div className='flex items-center justify-between text-sm'>
            <span>{c.name}</span>
            <span className='text-muted-foreground tabular-nums'>
              {c.visitors} · {c.value}%
            </span>
          </div>
          <div className='bg-muted h-1.5 overflow-hidden rounded-full'>
            <div
              className='bg-chart-1 h-full rounded-full'
              style={{ width: `${(c.value / channels[0].value) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function DeviceDonut({ className }: { className?: string }) {
  const total = devices.reduce((sum, d) => sum + d.visitors, 0);
  return (
    <div className='flex flex-col gap-4'>
      <div className={cn('relative mx-auto aspect-square w-full max-w-44', className)}>
        <ChartContainer config={deviceConfig} className='aspect-square w-full'>
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey='device' hideLabel />} />
            <Pie
              data={devices}
              dataKey='visitors'
              nameKey='device'
              innerRadius='68%'
              outerRadius='100%'
              paddingAngle={3}
              cornerRadius={6}
              stroke='none'
            />
          </PieChart>
        </ChartContainer>
        <div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center'>
          <span className='text-xl font-semibold tabular-nums'>{(total / 1000).toFixed(1)}k</span>
          <span className='text-muted-foreground text-xs'>visitors</span>
        </div>
      </div>
      <ul className='grid grid-cols-3 gap-2 text-xs'>
        {devices.map((d) => (
          <li key={d.device} className='flex flex-col items-center gap-0.5'>
            <span className='flex items-center gap-1.5 capitalize'>
              <span
                className='size-2 rounded-full'
                style={{ background: deviceConfig[d.device as 'desktop'].color }}
              />
              {d.device}
            </span>
            <span className='text-muted-foreground tabular-nums'>
              {Math.round((d.visitors / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WeeklyBars({ className }: { className?: string }) {
  return (
    <ChartContainer config={weeklyConfig} className={cn('aspect-auto w-full', className)}>
      <BarChart data={weekly} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray='3 3' />
        <XAxis dataKey='day' tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator='dashed' />} />
        <Bar dataKey='returning' stackId='a' fill='var(--color-returning)' radius={[0, 0, 4, 4]} />
        <Bar dataKey='new' stackId='a' fill='var(--color-new)' radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}

export function SalesList({ limit = sales.length }: { limit?: number }) {
  return (
    <ul className='flex flex-col gap-4'>
      {sales.slice(0, limit).map((s) => (
        <li key={s.email} className='flex items-center gap-3'>
          <Avatar className='size-9'>
            <AvatarFallback className='text-xs'>{initials(s.name)}</AvatarFallback>
          </Avatar>
          <div className='flex min-w-0 flex-1 flex-col'>
            <span className='truncate text-sm font-medium'>{s.name}</span>
            <span className='text-muted-foreground truncate text-xs'>{s.email}</span>
          </div>
          <span className='text-sm font-medium tabular-nums'>{s.amount}</span>
        </li>
      ))}
    </ul>
  );
}

export function ActivityFeed() {
  return (
    <ul className='flex flex-col gap-3.5'>
      {activity.map((a) => (
        <li key={a.text} className='flex items-center gap-3'>
          <IconChip icon={a.icon} className='bg-muted text-foreground size-7' />
          <span className='min-w-0 flex-1 truncate text-sm'>{a.text}</span>
          <span className='text-muted-foreground shrink-0 text-xs'>{a.time}</span>
        </li>
      ))}
    </ul>
  );
}

export function TopProducts() {
  return (
    <ul className='flex flex-col gap-3'>
      {topProducts.map((p, i) => (
        <li key={p.name} className='flex items-center gap-3'>
          <span className='text-muted-foreground w-4 text-xs tabular-nums'>{i + 1}</span>
          <div className='flex min-w-0 flex-1 flex-col gap-1.5'>
            <div className='flex items-center justify-between gap-2 text-sm'>
              <span className='truncate'>{p.name}</span>
              <span className='text-muted-foreground tabular-nums'>{p.sold.toLocaleString()}</span>
            </div>
            <div className='bg-muted h-1.5 overflow-hidden rounded-full'>
              <div className='bg-chart-2 h-full rounded-full' style={{ width: `${p.share}%` }} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
