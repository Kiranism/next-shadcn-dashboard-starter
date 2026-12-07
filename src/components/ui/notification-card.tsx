'use client';

import type { FC } from 'react';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type NotificationStatus = 'unread' | 'read' | 'archived';
export type ActionType = 'redirect' | 'api_call' | 'workflow' | 'modal';
export type ActionStyle = 'primary' | 'danger' | 'default';

export interface NotificationAction {
  id: string;
  label: string;
  type: ActionType;
  style?: ActionStyle;
  executed?: boolean;
}

export interface NotificationCardProps {
  id: string;
  title: string;
  body: string;
  status?: NotificationStatus;
  createdAt?: string | Date;
  actions?: NotificationAction[];
  onMarkAsRead?: (id: string) => void;
  onAction?: (notificationId: string, actionId: string, actionType: ActionType) => void;
  loadingActionId?: string;
  className?: string;
}

const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
};

const getActionIcon = (actionType: ActionType) => {
  const iconProps = { strokeWidth: 2.5 };
  switch (actionType) {
    case 'redirect':
      return <Icons.externalLink {...iconProps} />;
    case 'api_call':
      return <Icons.check {...iconProps} />;
    case 'workflow':
      return <Icons.clock {...iconProps} />;
    case 'modal':
      return <Icons.alertCircle {...iconProps} />;
    default:
      return null;
  }
};

export const NotificationCard: FC<NotificationCardProps> = ({
  id,
  title,
  body,
  status = 'unread',
  createdAt,
  actions = [],
  onMarkAsRead,
  onAction,
  loadingActionId,
  className
}) => {
  const isUnread = status === 'unread';

  return (
    // A list row, not a filled card: unread rows get a faint tint and a dot in
    // sidebar-primary, the theme's "active" colour (readable on every theme, unlike
    // primary, which some themes only use as a fill behind primary-foreground)
    <div
      className={cn(
        'group relative flex w-full items-start gap-3 rounded-lg px-3 py-3 transition-colors',
        isUnread ? 'bg-muted/50 hover:bg-muted' : 'hover:bg-muted/50',
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          'mt-1.5 size-2 shrink-0 rounded-full',
          isUnread ? 'bg-sidebar-primary' : 'bg-transparent'
        )}
      />

      <div className='flex min-w-0 flex-1 flex-col gap-0.5'>
        <div className='flex items-start justify-between gap-3'>
          <h3
            className={cn(
              'text-sm leading-snug',
              isUnread ? 'text-foreground font-medium' : 'text-muted-foreground'
            )}
          >
            {title}
            {isUnread && <span className='sr-only'> (unread)</span>}
          </h3>
          {createdAt && (
            // Relative time ("5m ago") differs between the server render and the browser;
            // React's documented escape hatch for timestamps
            <span
              suppressHydrationWarning
              className='text-muted-foreground shrink-0 text-xs tabular-nums'
            >
              {formatDate(createdAt)}
            </span>
          )}
        </div>

        <p className='text-muted-foreground text-[13px] leading-snug'>{body}</p>

        {(actions.length > 0 || (isUnread && onMarkAsRead)) && (
          <div className='mt-2 flex items-center justify-between gap-2'>
            <div className='flex flex-wrap items-center gap-1.5'>
              {actions.map((action) => {
                const isLoading = loadingActionId === action.id;
                const isExecuted = action.executed || false;
                const showLoading = isLoading && action.type !== 'modal';

                return (
                  <Button
                    key={action.id}
                    type='button'
                    variant='outline'
                    size='xs'
                    disabled={isLoading || isExecuted}
                    onClick={() => onAction?.(id, action.id, action.type)}
                    className={cn(
                      action.style === 'danger' && 'text-destructive hover:text-destructive'
                    )}
                  >
                    {showLoading ? (
                      <Icons.spinner className='animate-spin' />
                    ) : (
                      <>
                        {action.label}
                        {isExecuted ? <Icons.check /> : getActionIcon(action.type)}
                      </>
                    )}
                  </Button>
                );
              })}
            </div>

            {isUnread && onMarkAsRead && (
              <Button
                type='button'
                variant='ghost'
                size='icon-xs'
                onClick={() => onMarkAsRead(id)}
                aria-label='Mark as read'
                className='text-muted-foreground'
              >
                <Icons.check />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
