import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { useErpStore } from '../../../stores/useErpStore';
import type { PurchaseOrder } from '../../../types';
import { RecordListing, type ListingFilter } from '../../../components/listing/RecordListing';
import type { DataColumn } from '../../../components/tables/useDraggableTable';
import { FormModal } from '../../../components/forms/FormModal';
import { FormButton, FormField } from '../../../components/forms/FormControls';

const filters: ListingFilter<PurchaseOrder>[] = [
  { key: 'status', label: 'Status', value: item => item.status },
  { key: 'supplier', label: 'Supplier', value: item => item.supplierName },
  { key: 'destination', label: 'Destination', value: item => item.destination },
];
export const ProcurementPage = () => {
  const { purchaseOrders, createPurchaseOrder } = useErpStore();
  const [open, setOpen] = useState(false);
  const [supplier, setSupplier] = useState('');
  const [amount, setAmount] = useState('');
  const [destination, setDestination] = useState('Central Commissary Warehouse - Al Quoz');
  const columns = useMemo<DataColumn<PurchaseOrder>[]>(() => [
    { id: 'poNumber', label: 'PO Number', width: 150, value: item => item.poNumber },
    { id: 'supplierName', label: 'Supplier / Vendor', width: 230, value: item => item.supplierName },
    { id: 'issueDate', label: 'Issue Date', width: 125, value: item => item.issueDate },
    { id: 'expectedDelivery', label: 'Expected Delivery', width: 150, value: item => item.expectedDelivery },
    { id: 'destination', label: 'Destination', width: 250, value: item => item.destination },
    { id: 'totalAmount', label: 'Total Value (AED)', width: 145, value: item => item.totalAmount, render: item => item.totalAmount.toLocaleString() },
    { id: 'itemsCount', label: 'Items', width: 80, value: item => item.itemsCount },
    { id: 'status', label: 'Status', width: 125, value: item => item.status, render: item => <span className="erp-listing-status">{item.status.replaceAll('_', ' ')}</span> },
  ], []);
  return <RecordListing label="Procurement" stateKey="procurement-list" data={purchaseOrders} columns={columns} filterDefinitions={filters}
    actions={<FormButton icon={<Plus size={15} />} onClick={() => setOpen(true)}>New Purchase Order</FormButton>}>
    {open && <FormModal open title="Draft Supplier Purchase Order" onClose={() => setOpen(false)} validateNative submitLabel="Submit for Approval" onSubmit={event => {
      event.preventDefault(); if (!supplier.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0) return;
      const today = new Date(); const delivery = new Date(today); delivery.setDate(delivery.getDate() + 2);
      createPurchaseOrder({ poNumber: `PO-${today.getFullYear()}-${Date.now().toString().slice(-6)}`, supplierName: supplier.trim(), issueDate: today.toISOString().slice(0, 10), expectedDelivery: delivery.toISOString().slice(0, 10), totalAmount: Number(amount), itemsCount: 5, status: 'DRAFT', destination: destination.trim() });
      setSupplier(''); setAmount(''); setOpen(false);
    }}><div className="erp-form-stack">
      <FormField label="Supplier / Vendor Organization" required value={supplier} onChange={event => setSupplier(event.target.value)} />
      <FormField label="Total PO Value (AED)" required type="number" min="0.01" step="0.01" value={amount} onChange={event => setAmount(event.target.value)} />
      <FormField label="Delivery Receiving Hub" required value={destination} onChange={event => setDestination(event.target.value)} />
    </div></FormModal>}
  </RecordListing>;
};
