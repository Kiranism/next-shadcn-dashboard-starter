import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const heights = ['h-[55%]', 'h-[70%]', 'h-[60%]', 'h-[80%]', 'h-full', 'h-[65%]', 'h-[58%]'];

export function BarGraphSkeleton() {
  return (
    <Card className='h-full'>
      <CardHeader>
        <Skeleton className='h-5 w-32' />
        <Skeleton className='h-4 w-28' />
      </CardHeader>
      <CardContent>
        <div className='flex h-44 items-end gap-3 pb-6'>
          {heights.map((height, i) => (
            <Skeleton key={i} className={`flex-1 rounded-sm ${height}`} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
