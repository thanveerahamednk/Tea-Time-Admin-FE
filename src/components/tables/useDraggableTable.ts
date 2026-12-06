import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLegacyTable, getFilteredRowModel, getSortedRowModel, getPaginationRowModel, type LegacyColumnDef } from '@tanstack/react-table/legacy';
import type { ColumnOrderState, ColumnSizingState, PaginationState, SortingState } from '@tanstack/react-table';

export interface DataColumn<T extends object> {
  id: string; label: string; value: (row: T, index: number) => string | number | boolean | undefined;
  render?: (row: T, displayIndex: number) => ReactNode;
  width?: number; minWidth?: number; sortable?: boolean; hideable?: boolean; pin?: 'right' | false;
}
export const isRightPinnedColumn = (column: { id: string; pin?: 'right' | false }) =>
  column.pin === 'right' || (column.pin !== false && (column.id === 'status' || column.id === 'actions'));
interface TableOptions<T extends object> { data: T[]; columns: DataColumn<T>[]; stateKey: string; getRowId: (row: T) => string; search?: string; filterKey?: unknown; initialPageSize?: number }
interface SavedLayout { order?: string[]; sizes?: Record<string, number>; visibility?: Record<string, boolean> }

const readLayout = (key: string, columns: { id: string; hideable?: boolean }[]): SavedLayout => {
  try {
    const value = JSON.parse(localStorage.getItem(`teatime-table:${key}`) ?? '{}');
    const ids = columns.map(column => column.id);
    const order = [...new Set<string>((Array.isArray(value.order) ? value.order : []).filter((id: unknown) => typeof id === 'string' && ids.includes(id)))];
    const visibility = Object.fromEntries(columns.map(column => [column.id, column.hideable === false || value.visibility?.[column.id] !== false]));
    if (!Object.values(visibility).some(Boolean)) visibility[ids[0]] = true;
    const sizes = Object.fromEntries(columns.flatMap(column => {
      const size = value.sizes?.[column.id];
      return typeof size === 'number' && Number.isFinite(size) ? [[column.id, Math.min(800, Math.max(60, size))]] : [];
    }));
    return { order: [...order, ...ids.filter(id => !order.includes(id))], visibility, sizes };
  } catch { return {}; }
};

/** Adapts the shared v8-style reference API to the installed TanStack v9 compatibility entry. */
export const useDraggableTable = <T extends object,>({ data, columns, stateKey, getRowId, search = '', filterKey, initialPageSize = 25 }: TableOptions<T>) => {
  const [saved] = useState(() => readLayout(stateKey, columns));
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>(saved.order ?? columns.map(column => column.id));
  const resolvedColumnOrder = useMemo(() => {
    const pinned = columns.filter(isRightPinnedColumn).map(column => column.id);
    // Actions always sit at the outer edge, after any status columns.
    if (pinned.includes('actions')) {
      pinned.splice(pinned.indexOf('actions'), 1);
      pinned.push('actions');
    }
    const ids = [...new Set([...columnOrder, ...columns.map(column => column.id)])];
    return [...ids.filter(id => !pinned.includes(id)), ...pinned];
  }, [columns, columnOrder]);
  const [columnSizing, setColumnSizing] = useState<ColumnSizingState>(saved.sizes ?? {});
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>(saved.visibility ?? {});
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: initialPageSize });
  const [allRows, setAllRows] = useState(false);
  const definitions = useMemo<LegacyColumnDef<T>[]>(() => columns.map(column => ({
    id: column.id, header: column.label, accessorFn: column.value, size: column.width ?? 160,
    minSize: column.minWidth ?? 80, maxSize: 800, enableSorting: column.sortable !== false, enableHiding: column.hideable !== false,
  })), [columns]);
  const table = useLegacyTable<T>({
    data, columns: definitions, getRowId,
    state: { columnOrder: resolvedColumnOrder, columnSizing, columnVisibility, sorting, globalFilter: search, pagination: { ...pagination, pageSize: allRows ? Math.max(data.length, 1) : pagination.pageSize } },
    onColumnOrderChange: setColumnOrder, onColumnSizingChange: setColumnSizing, onColumnVisibilityChange: setColumnVisibility,
    onSortingChange: setSorting, onPaginationChange: setPagination,
    getFilteredRowModel: getFilteredRowModel(), getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: 'includesString', autoResetPageIndex: false,
  });
  const totalCount = table.getPrePaginatedRowModel().rows.length;
  useEffect(() => { setPagination(previous => ({ ...previous, pageIndex: 0 })); }, [search, filterKey]);
  useEffect(() => {
    const max = Math.max(0, Math.ceil(totalCount / (allRows ? Math.max(totalCount, 1) : pagination.pageSize)) - 1);
    if (pagination.pageIndex > max) setPagination(previous => ({ ...previous, pageIndex: max }));
  }, [totalCount, pagination.pageIndex, pagination.pageSize, allRows]);
  useEffect(() => {
    try { localStorage.setItem(`teatime-table:${stateKey}`, JSON.stringify({ order: resolvedColumnOrder, sizes: columnSizing, visibility: columnVisibility })); } catch { /* Optional layout persistence. */ }
  }, [stateKey, resolvedColumnOrder, columnSizing, columnVisibility]);
  return { table, columns, stateKey, totalCount, pageSize: allRows ? -1 : pagination.pageSize,
    setPageSize: (size: number) => { setAllRows(size === -1); setPagination({ pageIndex: 0, pageSize: size === -1 ? 25 : size }); },
    resetColumns: () => { setColumnOrder(columns.map(column => column.id)); setColumnSizing({}); setColumnVisibility({}); },
  };
};

export type DraggableTableModel<T extends object> = ReturnType<typeof useDraggableTable<T>>;
