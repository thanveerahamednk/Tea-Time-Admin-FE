import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import type { Outlet } from '../../../types';
import { RecordListing, type ListingFilter } from '../../../components/listing/RecordListing';
import { RecordDetails } from '../../../components/listing/ListingSummary';
import type { DataColumn } from '../../../components/tables/useDraggableTable';
import { TableRowActions } from '../../../components/tables/TableRowActions';
import { FormModal } from '../../../components/forms/FormModal';
import { FormButton } from '../../../components/forms/FormControls';
import { CreateOutletModal } from '../components/CreateOutletModal';

const filters: ListingFilter<Outlet>[] = [
  { key: 'city', label: 'City', value: item => item.city },
  { key: 'format', label: 'Outlet Format', value: item => item.format },
  { key: 'status', label: 'Status', value: item => item.status },
];
export const OutletsPage = () => {
  const { outlets, setSelectedOutletId } = useScopedErpStore();
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<Outlet | null>(null);
  const columns = useMemo<DataColumn<Outlet>[]>(() => [
    { id: 'code', label: 'Outlet Code', width: 135, value: item => item.code },
    { id: 'name', label: 'Outlet Name', width: 240, value: item => item.name },
    { id: 'city', label: 'City', width: 130, value: item => item.city },
    { id: 'region', label: 'Region', width: 140, value: item => item.region },
    { id: 'format', label: 'Format', width: 165, value: item => item.format },
    { id: 'status', label: 'Status', width: 145, value: item => item.status, render: item => <span className="erp-listing-status">{item.status.replaceAll('_', ' ')}</span> },
    { id: 'dailyRevenue', label: 'Revenue Today (AED)', width: 170, value: item => item.dailyRevenue, render: item => item.dailyRevenue.toLocaleString() },
    { id: 'target', label: 'Target', width: 115, value: item => item.dailyTarget ? item.dailyRevenue / item.dailyTarget * 100 : 0, render: item => item.dailyTarget ? `${Math.round(item.dailyRevenue / item.dailyTarget * 100)}%` : '—' },
    { id: 'orders', label: 'Orders / Teas', width: 130, value: item => item.ordersCountToday },
    { id: 'ticket', label: 'Avg Ticket (Min)', width: 140, value: item => item.averageBrewTimeMinutes },
    { id: 'manager', label: 'Store Manager', width: 180, value: item => item.managerName },
    { id: 'actions', label: 'Actions', width: 80, sortable: false, value: () => '', render: item => <TableRowActions label={item.name} actions={[{ label: 'View outlet', onClick: () => setSelected(item) }]} /> },
  ], []);
  return <RecordListing label="Outlets" stateKey="outlets-list" data={outlets} columns={columns} filterDefinitions={filters}
    actions={<FormButton icon={<Plus size={15} />} onClick={() => setCreating(true)}>New Outlet</FormButton>}>
    {creating && <CreateOutletModal open onClose={() => setCreating(false)} />}
    {selected && <FormModal open title="Outlet Details" readOnly onClose={() => setSelected(null)}>
      <RecordDetails items={[
        { label: 'Outlet Code', value: selected.code }, { label: 'Outlet Name', value: selected.name },
        { label: 'City', value: selected.city }, { label: 'Region', value: selected.region },
        { label: 'Format', value: selected.format }, { label: 'Status', value: selected.status.replaceAll('_', ' ') },
        { label: 'Daily Revenue', value: `AED ${selected.dailyRevenue.toLocaleString()}` }, { label: 'Daily Target', value: `AED ${selected.dailyTarget.toLocaleString()}` },
        { label: 'Seating Capacity', value: selected.seatingCapacity }, { label: 'Avg Ticket Time', value: `${selected.averageBrewTimeMinutes} min` },
        { label: 'Stock Health', value: `${selected.stockHealthPercentage}%` }, { label: 'Store Manager', value: selected.managerName },
        { label: 'Phone', value: selected.phone }, { label: 'Opening Hours', value: selected.openingHours },
      ]} />
      <FormButton style={{ marginTop: 20 }} onClick={() => { setSelectedOutletId(selected.id); setSelected(null); }}>Set as Global Outlet Filter</FormButton>
    </FormModal>}
  </RecordListing>;
};
