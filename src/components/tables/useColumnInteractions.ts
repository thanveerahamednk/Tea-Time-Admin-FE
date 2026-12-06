import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { isRightPinnedColumn, type DraggableTableModel } from './useDraggableTable';

export const useColumnInteractions = <T extends object,>(model: DraggableTableModel<T>) => {
  const cleanupRef = useRef<(() => void) | null>(null);
  const [drag, setDrag] = useState<{ source: string; target: string } | null>(null);
  useEffect(() => () => cleanupRef.current?.(), [model.stateKey]);
  const moveColumn = (source: string, target: string) => {
    if (source === target) return;
    if (model.columns.some(column => (column.id === source || column.id === target) && isRightPinnedColumn(column))) return;
    const order = model.table.getAllLeafColumns().map(column => column.id);
    const from = order.indexOf(source), to = order.indexOf(target);
    if (from < 0 || to < 0) return;
    order.splice(from, 1); order.splice(to, 0, source);
    model.table.setColumnOrder(order);
  };
  const start = (event: ReactPointerEvent<HTMLElement>, id: string, resize: boolean) => {
    if (event.button !== 0 || !event.isPrimary) return;
    cleanupRef.current?.(); event.preventDefault(); event.stopPropagation();
    const handle = event.currentTarget;
    const header = handle.closest('th')!;
    const tableElement = header.closest('table')!;
    const container = tableElement.parentElement!;
    const startX = event.clientX;
    const startWidth = header.getBoundingClientRect().width;
    const originalSizes = { ...model.table.getState().columnSizing };
    const headers = Array.from(tableElement.querySelectorAll<HTMLTableCellElement>('thead th'));
    const column = model.table.getColumn(id);
    const min = column?.columnDef.minSize ?? 80;
    let target = id, point = startX, frame = 0, moved = false, ended = false;
    const controller = new AbortController();
    const previousCursor = document.body.style.cursor, previousSelect = document.body.style.userSelect;
    document.body.style.cursor = resize ? 'col-resize' : 'grabbing'; document.body.style.userSelect = 'none';
    const render = () => {
      frame = 0;
      if (resize) model.table.setColumnSizing(previous => ({ ...previous, [id]: Math.min(800, Math.max(min, startWidth + point - startX)) }));
      else if (Math.abs(point - startX) >= 4) {
        moved = true;
        const rect = container.getBoundingClientRect();
        if (point > rect.right - 35) container.scrollLeft += 15;
        if (point < rect.left + 35) container.scrollLeft -= 15;
        const next = headers.find(cell => point < cell.getBoundingClientRect().left + cell.getBoundingClientRect().width / 2) ?? headers.at(-1)!;
        target = next.dataset.columnId!; setDrag({ source: id, target });
      }
    };
    const end = (commit: boolean) => {
      if (ended) return;
      ended = true; cancelAnimationFrame(frame); controller.abort();
      if (commit) { render(); if (!resize && moved) moveColumn(id, target); }
      else if (resize) model.table.setColumnSizing(originalSizes);
      if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
      document.body.style.cursor = previousCursor; document.body.style.userSelect = previousSelect;
      setDrag(null); cleanupRef.current = null;
    };
    const options = { signal: controller.signal };
    window.addEventListener('pointermove', next => {
      if (next.pointerId !== event.pointerId) return;
      next.preventDefault(); point = next.clientX; if (!frame) frame = requestAnimationFrame(render);
    }, { ...options, passive: false });
    window.addEventListener('pointerup', next => { if (next.pointerId === event.pointerId) { point = next.clientX; end(true); } }, options);
    window.addEventListener('pointercancel', () => end(false), options);
    window.addEventListener('blur', () => end(false), options);
    window.addEventListener('resize', () => end(false), options);
    window.addEventListener('keydown', next => { if (next.key === 'Escape') { next.preventDefault(); next.stopPropagation(); end(false); } }, { ...options, capture: true });
    handle.addEventListener('lostpointercapture', () => end(false), options);
    handle.setPointerCapture(event.pointerId);
    cleanupRef.current = () => end(false);
  };
  return { drag, moveColumn, startDrag: (event: ReactPointerEvent<HTMLElement>, id: string) => start(event, id, false),
    startResize: (event: ReactPointerEvent<HTMLElement>, id: string) => start(event, id, true) };
};
