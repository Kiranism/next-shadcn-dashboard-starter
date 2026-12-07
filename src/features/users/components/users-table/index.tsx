'use client';

import { useDeferredValue } from 'react';

import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { useDataTable } from '@/hooks/use-data-table';
import { cn } from '@/lib/utils';
import { useSuspenseQuery } from '@tanstack/react-query';
import { parseAsInteger, useQueryStates } from 'nuqs';
import {
  getColumnFilterParser,
  getSortingStateParser,
  serializeColumnFilter
} from '@/lib/data-table-parsers';
import type { ColumnFilterItem } from '@/lib/data-table-types';
import { userQueries } from '../../api/queries';
import { columns } from './columns';

/** A filter as its URL text, "Electronics,Books", which is what the server's prefetch reads. */
const urlValue = (filters: ColumnFilterItem[] | null) =>
  filters?.[0] ? serializeColumnFilter(filters[0]) : undefined;

export function UsersTable() {
  const [params] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    perPage: parseAsInteger.withDefault(10),
    // The table's filters, read with its own parsers: nuqs hands every hook on a key
    // the same parsed value, so a plain string parser here would get filter objects.
    name: getColumnFilterParser('name', 'text'),
    role: getColumnFilterParser('role', 'multiSelect'),
    // Same parser as the server searchParamsCache, so the prefetched query key matches
    sort: getSortingStateParser().withDefault([])
  });

  const filters = {
    page: params.page,
    limit: params.perPage,
    ...(urlValue(params.name) && { search: urlValue(params.name) }),
    ...(urlValue(params.role) && { roles: urlValue(params.role) }),
    ...(params.sort.length > 0 && { sort: JSON.stringify(params.sort) })
  };

  // A new filter, sort or page keeps the current rows on screen, dimmed, while
  // the next ones load, instead of swapping the table (and an open filter) for
  // the loading skeleton (React docs: useDeferredValue, "Showing stale content").
  const key = JSON.stringify(filters);
  const shownKey = useDeferredValue(key);
  const isStale = key !== shownKey;
  const { data } = useSuspenseQuery(userQueries.list(JSON.parse(shownKey) as typeof filters));

  const pageCount = Math.ceil(data.total_users / params.perPage);

  const { table } = useDataTable({
    data: data.users,
    columns,
    pageCount,
    shallow: true,
    debounceMs: 500,
    initialState: {
      columnPinning: { start: [], end: ['actions'] }
    }
  });

  return (
    <DataTable
      table={table}
      aria-busy={isStale}
      className={cn('transition-opacity', isStale && 'opacity-60 delay-150')}
    >
      <DataTableToolbar table={table} />
    </DataTable>
  );
}

export function UsersTableSkeleton() {
  return (
    <div className='flex flex-1 animate-pulse flex-col gap-4'>
      <div className='bg-muted h-10 w-full rounded' />
      <div className='bg-muted h-96 w-full rounded-lg' />
      <div className='bg-muted h-10 w-full rounded' />
    </div>
  );
}
