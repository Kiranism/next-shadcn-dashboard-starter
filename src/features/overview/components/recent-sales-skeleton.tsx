import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function RecentSalesSkeleton() {
  return (
    <Card className='h-full'>
      <CardHeader>
        <Skeleton className='h-5 w-28' />
        <Skeleton className='h-4 w-36' />
      </CardHeader>
      <CardContent className='flex flex-col gap-4'>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className='flex items-center gap-3'>
            <Skeleton className='size-9 rounded-full' />
            <div className='flex flex-1 flex-col gap-1.5'>
              <Skeleton className='h-3.5 w-28' />
              <Skeleton className='h-3 w-36' />
            </div>
            <Skeleton className='h-4 w-16' />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
