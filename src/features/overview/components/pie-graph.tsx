'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { DeviceDonut } from './widgets';

/** Sessions by device as a donut chart with a legend. */
export function PieGraph() {
  return (
    <Card className='h-full'>
      <CardHeader>
        <CardTitle>Devices</CardTitle>
        <CardDescription>Sessions by device</CardDescription>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col justify-center'>
        <DeviceDonut className='max-w-36' />
      </CardContent>
    </Card>
  );
}
