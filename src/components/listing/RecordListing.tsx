import { useMemo, useState, type ReactNode } from 'react';
import { ListingPage } from './ListingPage';
import { DataTable } from '../tables/DataTable';
import { useDraggableTable, type DataColumn } from '../tables/useDraggableTable';
import { CommonFilter, type SelectedFilters } from '../widgets/CommonFilter';

export interface ListingFilter<T> { key: string; label: string; value: (record: T) => string }

/** Filter definitions derive searchable options from the page's permitted records. */
export const useListingFilters = <T,>(data: T[], definitions: ListingFilter<T>[], initialFilters: SelectedFilters = {}) => {
  const [selected, setSelected] = useState<SelectedFilters>(initialFilters);
  const filtered = useMemo(() => data.filter(record => definitions.every(group => !selected[group.key]?.length || selected[group.key].includes(group.value(record)))), [data, definitions, selected]);
  const groups = useMemo(() => definitions.map(group => ({ key: group.key, label: group.label,
    options: Array.from(new Set(data.map(group.value))).filter(Boolean).sort().map(value => ({ id: value, title: value.replaceAll('_', ' ') })),
  })), [data, definitions]);
  const filters = groups.length ? <CommonFilter filters={groups} selectedFilters={selected}
    onFilterChange={(key, values) => setSelected(previous => ({ ...previous, [key]: values }))} onClearAll={() => setSelected({})} /> : undefined;
  return { data: filtered, filters, selected };
};

interface RecordListingProps<T extends { id: string }> {
  label: string; stateKey: string; data: T[]; columns: DataColumn<T>[];
  filterDefinitions?: ListingFilter<T>[]; initialFilters?: SelectedFilters;
  actions?: ReactNode | ((records: T[]) => ReactNode); summary?: ReactNode | ((records: T[]) => ReactNode); children?: ReactNode;
}
const noFilters: never[] = [];

export const RecordListing = <T extends { id: string },>({ label, stateKey, data, columns, filterDefinitions = noFilters, initialFilters, actions, summary, children }: RecordListingProps<T>) => {
  const [search, setSearch] = useState('');
  const listing = useListingFilters(data, filterDefinitions, initialFilters);
  const model = useDraggableTable({ data: listing.data, columns, stateKey, search, filterKey: listing.selected, getRowId: record => record.id });
  const visibleRecords = model.table.getPrePaginatedRowModel().rows.map(row => row.original);
  return <ListingPage label={label}>
    <DataTable model={model} label={label} search={search} onSearchChange={setSearch} filters={listing.filters}
      actions={typeof actions === 'function' ? actions(visibleRecords) : actions} summary={typeof summary === 'function' ? summary(visibleRecords) : summary} />
    {children}
  </ListingPage>;
};
