import { useMemo } from 'react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import { Monitor, Wifi, Car, CookingPot } from 'lucide-react';
import type { StoreTerminal } from '../../../types';
import { RecordListing, type ListingFilter } from '../../../components/listing/RecordListing';
import { ListingSummary } from '../../../components/listing/ListingSummary';
import type { DataColumn } from '../../../components/tables/useDraggableTable';

const filters: ListingFilter<StoreTerminal>[] = [
  { key: 'outlet', label: 'Outlet', value: item => item.outletName },
  { key: 'type', label: 'Hardware Role', value: item => item.terminalType },
  { key: 'status', label: 'Status', value: item => item.status },
];
export const StorePage = () => {
  const { storeTerminals, outlets, selectedOutletId } = useScopedErpStore();
  const columns = useMemo<DataColumn<StoreTerminal>[]>(() => [
    { id: 'terminalCode', label: 'Terminal ID', width: 165, value: item => item.terminalCode },
    { id: 'outletName', label: 'Outlet', width: 230, value: item => item.outletName },
    { id: 'terminalType', label: 'Hardware Role', width: 210, value: item => item.terminalType },
    { id: 'lastPing', label: 'Heartbeat Ping', width: 145, value: item => item.lastPing },
    { id: 'todayTransactions', label: 'Today Receipts', width: 140, value: item => item.todayTransactions },
    { id: 'todayVolume', label: 'Terminal Sales (AED)', width: 175, value: item => item.todayVolume, render: item => item.todayVolume.toLocaleString() },
    { id: 'status', label: 'Device Status', width: 130, value: item => item.status, render: item => <span className="erp-listing-status">{item.status}</span> },
  ], []);
  const initialOutlet = outlets.find(item => item.id === selectedOutletId);
  return <RecordListing label="Store Terminals" stateKey="terminals-list" data={storeTerminals} columns={columns} filterDefinitions={filters}
    initialFilters={initialOutlet ? { outlet: [initialOutlet.name] } : {}}
    summary={records => <ListingSummary items={[
      { label: 'Terminals', value: records.length, icon: <Monitor size={23} /> },
      { label: 'Online / Busy', value: records.filter(item => item.status === 'ONLINE' || item.status === 'BUSY').length, icon: <Wifi size={23} /> },
      { label: 'Drive-Thru POS', value: records.filter(item => item.terminalType === 'Drive-Thru Window POS').length, icon: <Car size={23} /> },
      { label: 'Kitchen Displays', value: records.filter(item => item.terminalType === 'Kitchen KDS Display').length, icon: <CookingPot size={23} /> },
    ]} />} />;
};
