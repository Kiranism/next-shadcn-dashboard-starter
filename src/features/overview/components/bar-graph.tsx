'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { WeeklyBars } from './widgets';

/** Weekly visitors, new vs returning, as a stacked bar chart. */
export function BarGraph() {
  return (
    <Card className='h-full'>
      <CardHeader>
        <CardTitle>Weekly visitors</CardTitle>
        <CardDescription>New vs returning</CardDescription>
      </CardHeader>
      <CardContent>
        <WeeklyBars className='h-44' />
      </CardContent>
    </Card>
  );
}
