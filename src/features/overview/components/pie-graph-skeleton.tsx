import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function PieGraphSkeleton() {
  return (
    <Card className='h-full'>
      <CardHeader>
        <Skeleton className='h-5 w-20' />
        <Skeleton className='h-4 w-32' />
      </CardHeader>
      <CardContent className='flex flex-1 flex-col items-center justify-center gap-4'>
        <Skeleton className='size-36 rounded-full' />
        <div className='grid w-full grid-cols-3 gap-2'>
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className='mx-auto h-8 w-14' />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
