import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function AreaGraphSkeleton() {
  return (
    <Card className='h-full'>
      <CardContent className='flex flex-1 flex-col gap-4'>
        <div className='flex items-start justify-between gap-3'>
          <div className='flex flex-col gap-2'>
            <Skeleton className='h-4 w-24' />
            <Skeleton className='h-11 w-56' />
          </div>
          <Skeleton className='h-7 w-28' />
        </div>
        <div className='relative h-56 lg:h-[15.5rem]'>
          <div className='from-chart-1/5 to-chart-1/15 absolute inset-0 rounded-lg bg-linear-to-t' />
          <Skeleton className='absolute right-0 bottom-0 left-0 h-px' />
        </div>
      </CardContent>
    </Card>
  );
}
