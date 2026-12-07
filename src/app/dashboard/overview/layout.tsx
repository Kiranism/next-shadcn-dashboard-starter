import { auth } from '@clerk/nextjs/server';
import PageContainer from '@/components/layout/page-container';
import {
  ActivityTile,
  ChannelsTile,
  GoalTile,
  KpiTile,
  TopProductsTile
} from '@/features/overview/components/overview-tiles';
import React from 'react';

// Bento grid: 1 column on phones, 2 on tablets, 4 on desktop. The four slots (revenue,
// devices, sales, weekly visitors) stream in through parallel routes with their own
// skeletons; the other tiles render straight away. grid-flow-dense packs tiles around
// the 2x2 revenue tile.
export default async function OverViewLayout({
  sales,
  pie_stats,
  bar_stats,
  area_stats
}: {
  sales: React.ReactNode;
  pie_stats: React.ReactNode;
  bar_stats: React.ReactNode;
  area_stats: React.ReactNode;
}) {
  await auth.protect();

  return (
    <PageContainer>
      <div className='flex flex-1 flex-col gap-4'>
        <div>
          <h2 className='text-2xl font-bold tracking-tight'>Welcome back</h2>
          <p className='text-muted-foreground text-sm'>Here&apos;s how your business is doing.</p>
        </div>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-4'>
          <div className='md:col-span-2 lg:row-span-2'>{area_stats}</div>
          <KpiTile kpiKey='customers' />
          <KpiTile kpiKey='accounts' />
          <GoalTile />
          <KpiTile kpiKey='orders' bars />

          <ChannelsTile className='md:col-span-2' />
          <div>{pie_stats}</div>
          <div>{sales}</div>

          <div className='md:col-span-2'>{bar_stats}</div>
          <ActivityTile />
          <TopProductsTile />
        </div>
      </div>
    </PageContainer>
  );
}
