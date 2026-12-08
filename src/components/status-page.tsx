import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { cn } from '@/lib/utils';

/**
 * Full-page state (404, 500, 403, maintenance) built on shadcn's Empty. Pass an HTTP `code`
 * for the large numeral, or an `icon` for states without one. Actions are passed in, so the
 * same component works in route files, error boundaries and access fallbacks.
 */
export function StatusPage({
  code,
  icon,
  title,
  description,
  actions,
  footer,
  className
}: {
  code?: string;
  icon?: React.ReactNode;
  title: string;
  description: React.ReactNode;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <Empty className={cn('gap-6 border-0 p-0', className)}>
      <EmptyHeader className='max-w-md gap-3'>
        {code ? (
          <p
            aria-hidden='true'
            className='from-foreground/80 to-foreground/10 bg-gradient-to-b bg-clip-text font-mono text-7xl font-bold tracking-tighter text-transparent tabular-nums select-none sm:text-8xl'
          >
            {code}
          </p>
        ) : (
          icon && (
            <EmptyMedia className='bg-muted text-foreground size-12 rounded-xl [&_svg]:size-6'>
              {icon}
            </EmptyMedia>
          )
        )}
        <EmptyTitle className='text-xl font-semibold'>
          {code && <span className='sr-only'>{code}: </span>}
          {title}
        </EmptyTitle>
        <EmptyDescription className='text-sm'>{description}</EmptyDescription>
      </EmptyHeader>
      {(actions || footer) && (
        <EmptyContent className='gap-4'>
          {actions && <div className='flex flex-wrap justify-center gap-2'>{actions}</div>}
          {footer}
        </EmptyContent>
      )}
    </Empty>
  );
}
