import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export interface EnhancedPaginationProps {
  pageIndex: number; pageSize: number; totalCount: number;
  onPageChange: (page: number) => void; onPageSizeChange: (size: number) => void;
  rowsPerPageOptions?: number[]; disabled?: boolean;
}

export const EnhancedPagination = ({ pageIndex, pageSize, totalCount, onPageChange, onPageSizeChange, rowsPerPageOptions = [5, 10, 25, 50, 100, -1], disabled = false }: EnhancedPaginationProps) => {
  const pageCount = pageSize === -1 ? Number(totalCount > 0) : Math.ceil(totalCount / pageSize);
  const last = Math.max(0, pageCount - 1);
  const page = Math.max(0, Math.min(pageIndex, last));
  const pages = [...new Set([0, page - 1, page, page + 1, last].filter(item => item >= 0 && item < pageCount))].sort((a, b) => a - b);
  const firstRecord = totalCount ? pageSize === -1 ? 1 : page * pageSize + 1 : 0;
  const lastRecord = pageSize === -1 ? totalCount : Math.min((page + 1) * pageSize, totalCount);
  return <footer className="erp-table-pagination">
    <label>Rows per page: <select aria-label="Rows per page" value={pageSize} disabled={disabled} onChange={event => onPageSizeChange(Number(event.target.value))}>
      {rowsPerPageOptions.map(size => <option key={size} value={size}>{size === -1 ? 'All' : size}</option>)}
    </select></label>
    <nav aria-label="Table pagination">
      <button type="button" aria-label="First page" disabled={disabled || page === 0} onClick={() => onPageChange(0)}><ChevronsLeft size={15} /></button>
      <button type="button" aria-label="Previous page" disabled={disabled || page === 0} onClick={() => onPageChange(page - 1)}><ChevronLeft size={15} /></button>
      {!pageCount && <span>No data</span>}
      {pages.map((item, index) => <span className="erp-table-page-number" key={item}>
        {index > 0 && item - pages[index - 1] > 1 && <span aria-hidden="true">…</span>}
        <button type="button" aria-label={`Page ${item + 1}`} aria-current={page === item ? 'page' : undefined} disabled={disabled} onClick={() => onPageChange(item)}>{item + 1}</button>
      </span>)}
      <button type="button" aria-label="Next page" disabled={disabled || page >= last} onClick={() => onPageChange(page + 1)}><ChevronRight size={15} /></button>
      <button type="button" aria-label="Last page" disabled={disabled || page >= last} onClick={() => onPageChange(last)}><ChevronsRight size={15} /></button>
    </nav>
    <span role="status" aria-live="polite">{totalCount ? `${firstRecord} – ${lastRecord} of ${totalCount}` : 'No records'}</span>
  </footer>;
};
