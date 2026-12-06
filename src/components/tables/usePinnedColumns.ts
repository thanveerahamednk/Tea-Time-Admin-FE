import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { isRightPinnedColumn } from './useDraggableTable';

interface VisibleColumn { id: string; getSize: () => number }

/** Measure actual cells because tables also stretch to fill wider viewports. */
export const usePinnedColumns = (visible: VisibleColumn[], definitions: { id: string; pin?: 'right' | false }[]) => {
  const tableRef = useRef<HTMLTableElement>(null);
  const [widths, setWidths] = useState<Record<string, number>>({});
  const pinnedIds = new Set(definitions.filter(isRightPinnedColumn).map(column => column.id));
  const pinned = visible.filter(column => pinnedIds.has(column.id));
  const layoutKey = visible.map(column => `${column.id}:${column.getSize()}:${pinnedIds.has(column.id)}`).join('|');

  useLayoutEffect(() => {
    const element = tableRef.current;
    if (!element) return;
    const headers = Array.from(element.querySelectorAll<HTMLTableCellElement>('thead th'));
    const measure = () => {
      const next = Object.fromEntries(headers.map(header => [header.dataset.columnId!, header.getBoundingClientRect().width]));
      setWidths(previous => Object.keys(next).length === Object.keys(previous).length && Object.entries(next).every(([id, width]) => Math.abs((previous[id] ?? 0) - width) < 0.01) ? previous : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    headers.forEach(header => observer.observe(header));
    return () => observer.disconnect();
  }, [layoutKey]);

  let right = 0;
  const offsets = new Map<string, number>();
  for (const column of [...pinned].reverse()) {
    offsets.set(column.id, right);
    right += widths[column.id] ?? column.getSize();
  }
  return { tableRef, firstPinnedId: pinned[0]?.id,
    isPinned: (id: string) => offsets.has(id),
    style: (id: string): CSSProperties | undefined => offsets.has(id) ? { right: offsets.get(id) } : undefined,
  };
};
