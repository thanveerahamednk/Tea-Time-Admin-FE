import { useMemo, useState } from 'react';
import { useErpStore } from '../../../stores/useErpStore';
import { Package, TriangleAlert, CircleAlert } from 'lucide-react';
import type { InventoryItem } from '../../../types';
import { RecordListing, type ListingFilter } from '../../../components/listing/RecordListing';
import { ListingSummary } from '../../../components/listing/ListingSummary';
import type { DataColumn } from '../../../components/tables/useDraggableTable';
import { TableRowActions } from '../../../components/tables/TableRowActions';
import { FormModal } from '../../../components/forms/FormModal';
import { FormField } from '../../../components/forms/FormControls';

const filters: ListingFilter<InventoryItem>[] = [
  { key: 'category', label: 'Category', value: item => item.category },
  { key: 'status', label: 'Stock status', value: item => item.status },
  { key: 'supplier', label: 'Supplier', value: item => item.supplier },
];
export const InventoryPage = () => {
  const { inventory, updateInventoryStock } = useErpStore();
  const [selected, setSelected] = useState<InventoryItem | null>(null);
  const [stock, setStock] = useState('');
  const columns = useMemo<DataColumn<InventoryItem>[]>(() => [
    { id: 'sku', label: 'SKU Code', width: 125, value: item => item.sku },
    { id: 'name', label: 'Ingredient', width: 240, value: item => item.name },
    { id: 'shelfLifeDays', label: 'Shelf Life (Days)', width: 135, value: item => item.shelfLifeDays },
    { id: 'category', label: 'Category', width: 185, value: item => item.category },
    { id: 'centralStock', label: 'Central Stock', width: 135, value: item => item.centralStock, render: item => `${item.centralStock.toLocaleString()} ${item.unit}` },
    { id: 'reorderLevel', label: 'Reorder Threshold', width: 150, value: item => item.reorderLevel, render: item => `${item.reorderLevel} ${item.unit}` },
    { id: 'costPerUnit', label: 'Unit Cost (AED)', width: 135, value: item => item.costPerUnit, render: item => item.costPerUnit.toFixed(2) },
    { id: 'status', label: 'Status', width: 120, value: item => item.status, render: item => <span className="erp-listing-status">{item.status.replaceAll('_', ' ')}</span> },
    { id: 'supplier', label: 'Primary Supplier', width: 210, value: item => item.supplier },
    { id: 'actions', label: 'Actions', width: 80, sortable: false, value: () => '', render: item => <TableRowActions label={item.name} actions={[{ label: 'Adjust stock', onClick: () => { setSelected(item); setStock(String(item.centralStock)); } }]} /> },
  ], []);
  return <RecordListing label="Inventory" stateKey="inventory-list" data={inventory} columns={columns} filterDefinitions={filters}
    summary={records => <ListingSummary items={[
      { label: 'Ingredients', value: records.length, icon: <Package size={23} /> },
      { label: 'Low stock', value: records.filter(item => item.status === 'LOW_STOCK').length, icon: <TriangleAlert size={23} /> },
      { label: 'Critical', value: records.filter(item => item.status === 'CRITICAL').length, icon: <CircleAlert size={23} /> },
    ]} />}>
    {selected && <FormModal open title={`Adjust Stock: ${selected.name}`} onClose={() => setSelected(null)} validateNative onSubmit={event => {
      event.preventDefault(); const value = Number(stock); if (stock.trim() && Number.isFinite(value) && value >= 0) { updateInventoryStock(selected.id, value); setSelected(null); }
    }} submitLabel="Update Stock"><div className="erp-form-stack">
      <FormField label="Ingredient" value={selected.name} readOnly />
      <FormField label={`Central Stock (${selected.unit})`} required type="number" min="0" step="any" value={stock} onChange={event => setStock(event.target.value)} />
    </div></FormModal>}
  </RecordListing>;
};
