import { useId, useState, type ReactNode } from 'react';
import { Popover } from '@mui/material';
import { ArrowDown, ArrowUp, ArrowUpDown, Columns3, GripVertical, RotateCcw } from 'lucide-react';
import { FormButton, formThemeStyle } from '../forms/FormControls';
import { ListingToolbar } from '../listing/ListingToolbar';
import { EnhancedPagination } from './EnhancedPagination';
import { useColumnInteractions } from './useColumnInteractions';
import { usePinnedColumns } from './usePinnedColumns';
import type { DraggableTableModel } from './useDraggableTable';
import './tables.css';

interface DataTableProps<T extends object> {
  model: DraggableTableModel<T>; label: string; search: string; onSearchChange: (value: string) => void;
  filters?: ReactNode; actions?: ReactNode; summary?: ReactNode; loading?: boolean; emptyMessage?: string;
}

/** Compact shared listing with draggable/resizable columns and controlled search. */
export const DataTable = <T extends object,>({ model, label, search, onSearchChange, filters, actions, summary, loading = false, emptyMessage = 'No data available' }: DataTableProps<T>) => {
  const { table, columns } = model;
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const id = useId();
  const interactions = useColumnInteractions(model);
  const visible = table.getVisibleLeafColumns();
  const pinning = usePinnedColumns(visible, columns);
  const pinnedClass = (id: string) => pinning.isPinned(id) ? `is-pinned-right${pinning.firstPinnedId === id ? ' is-first-pinned' : ''}` : '';
  const rows = table.getRowModel().rows;
  const definitions = new Map(columns.map(column => [column.id, column]));
  const { pagination } = table.getState();
  return <div className="erp-data-table" style={formThemeStyle}>
    <ListingToolbar search={search} onSearchChange={onSearchChange} searchLabel={`Search ${label.toLowerCase()}`} filters={filters} actions={<>
      <div className="erp-table-column-controls">
        <FormButton variant="secondary" icon={<Columns3 size={14} />} aria-haspopup="dialog" aria-controls={anchor ? id : undefined} aria-expanded={Boolean(anchor)} onClick={event => setAnchor(event.currentTarget)}>
          Columns <span>{visible.length}/{columns.length}</span>
        </FormButton>
        <FormButton variant="secondary" aria-label={`Reset ${label.toLowerCase()} columns`} title="Reset columns" icon={<RotateCcw size={14} />} onClick={model.resetColumns} />
      </div>{actions}
    </>} />
    <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      slotProps={{ paper: { className: 'erp-table-column-menu', style: formThemeStyle } }}>
      <div id={id} role="dialog" aria-label="Column visibility"><strong>Show columns</strong>
        {table.getAllLeafColumns().map(column => <label key={column.id}><input type="checkbox" checked={column.getIsVisible()} disabled={!column.getCanHide() || (column.getIsVisible() && visible.length === 1)}
          onChange={() => column.toggleVisibility()} />{definitions.get(column.id)?.label}</label>)}
      </div>
    </Popover>
    {summary}
    <div className="erp-table-scroll" role="region" aria-label={`${label}, scroll to see more columns`} tabIndex={0}>
      <table ref={pinning.tableRef} aria-label={label} aria-busy={loading} style={{ width: table.getTotalSize(), minWidth: '100%' }}>
        <colgroup>{visible.map(column => <col key={column.id} style={{ width: column.getSize() }} />)}</colgroup>
        <thead><tr>{visible.map(column => {
          const definition = definitions.get(column.id)!;
          const sort = column.getIsSorted();
          return <th key={column.id} scope="col" data-column-id={column.id} aria-sort={sort === 'asc' ? 'ascending' : sort === 'desc' ? 'descending' : undefined}
            style={pinning.style(column.id)} className={`${pinnedClass(column.id)} ${interactions.drag?.source === column.id ? 'is-dragging' : ''} ${interactions.drag?.target === column.id ? 'is-drop-target' : ''}`}>
            <div className="erp-table-header-content">
              {!pinning.isPinned(column.id) && <button type="button" className="erp-table-drag-handle" aria-label={`Move ${definition.label} column`} title="Drag to reorder; use Left/Right keys to move"
                onPointerDown={event => interactions.startDrag(event, column.id)} onKeyDown={event => {
                  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
                  event.preventDefault();
                  const target = visible[visible.indexOf(column) + (event.key === 'ArrowLeft' ? -1 : 1)];
                  if (target) interactions.moveColumn(column.id, target.id);
                }}><GripVertical size={11} /></button>}
              {column.getCanSort() ? <button type="button" className="erp-table-sort" onClick={column.getToggleSortingHandler()}>
                {definition.label}{sort === 'asc' ? <ArrowUp size={12} /> : sort === 'desc' ? <ArrowDown size={12} /> : <ArrowUpDown size={12} />}
              </button> : <span>{definition.label}</span>}
              <span role="separator" aria-label={`Resize ${definition.label} column`} aria-orientation="vertical" tabIndex={0}
                aria-valuenow={Math.round(column.getSize())} aria-valuemin={definition.minWidth ?? 80} aria-valuemax={800}
                className="erp-table-resizer" title="Drag to resize; double-click to reset"
                onPointerDown={event => interactions.startResize(event, column.id)} onDoubleClick={() => column.resetSize()}
                onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                  event.preventDefault(); table.setColumnSizing(previous => ({ ...previous, [column.id]: Math.min(800, Math.max(definition.minWidth ?? 80, column.getSize() + (event.key === 'ArrowLeft' ? -10 : 10))) }));
                } }} />
            </div>
          </th>;
        })}</tr></thead>
        <tbody>{loading ? <tr><td colSpan={visible.length} className="erp-table-empty">Loading…</td></tr> : rows.length ? rows.map((row, index) => <tr key={row.id}>
          {row.getVisibleCells().map(cell => {
            const definition = definitions.get(cell.column.id)!;
            const value = cell.getValue();
            return <td key={cell.id} data-column-id={cell.column.id} title={definition.render ? undefined : String(value ?? '')}
              style={pinning.style(cell.column.id)} className={`${pinnedClass(cell.column.id)} ${interactions.drag?.source === cell.column.id ? 'is-dragging' : ''}`}>
              {definition.render ? definition.render(row.original, pagination.pageIndex * pagination.pageSize + index) : String(value ?? '—')}
            </td>;
          })}
        </tr>) : <tr><td className="erp-table-empty" colSpan={visible.length}>{emptyMessage}</td></tr>}</tbody>
      </table>
    </div>
    <EnhancedPagination pageIndex={pagination.pageIndex} pageSize={model.pageSize} totalCount={model.totalCount} disabled={loading}
      onPageChange={page => table.setPageIndex(page)} onPageSizeChange={model.setPageSize} />
  </div>;
};

export { DataTable as DraggableTable };
