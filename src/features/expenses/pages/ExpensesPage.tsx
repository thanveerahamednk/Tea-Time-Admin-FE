import { useMemo, useState } from 'react';
import { Plus, ReceiptText, Wallet } from 'lucide-react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import type { Expense } from '../../../types';
import { RecordListing, type ListingFilter } from '../../../components/listing/RecordListing';
import { ListingSummary } from '../../../components/listing/ListingSummary';
import type { DataColumn } from '../../../components/tables/useDraggableTable';
import { FormModal } from '../../../components/forms/FormModal';
import { FormButton, FormField, FormSelect } from '../../../components/forms/FormControls';

const categories: Expense['category'][] = ['Fresh Dairy & Milk', 'Store Utilities (DEWA)', 'Packaging Cartons', 'Tea Boiler Servicing', 'Store Sanitation & Hygiene'];
const payments: Expense['paymentMode'][] = ['Bank Transfer', 'Corporate Card', 'Petty Cash'];
const options = (values: string[]) => values.map(value => ({ value, label: value }));
const filters: ListingFilter<Expense>[] = [
  { key: 'outlet', label: 'Outlet', value: item => item.outletName },
  { key: 'category', label: 'Category', value: item => item.category },
  { key: 'status', label: 'Status', value: item => item.status },
  { key: 'payment', label: 'Payment Mode', value: item => item.paymentMode },
];
export const ExpensesPage = () => {
  const { expenses, outlets, addExpense, selectedOutletId } = useScopedErpStore();
  const [open, setOpen] = useState(false);
  const [outletId, setOutletId] = useState(outlets[0]?.id ?? '');
  const [category, setCategory] = useState<Expense['category']>('Fresh Dairy & Milk');
  const [amount, setAmount] = useState('');
  const [payment, setPayment] = useState<Expense['paymentMode']>('Bank Transfer');
  const [description, setDescription] = useState('');
  const columns = useMemo<DataColumn<Expense>[]>(() => [
    { id: 'voucherNo', label: 'Voucher No', width: 145, value: item => item.voucherNo },
    { id: 'outletName', label: 'Outlet', width: 215, value: item => item.outletName },
    { id: 'category', label: 'Expense Category', width: 205, value: item => item.category },
    { id: 'description', label: 'Description', width: 260, value: item => item.description },
    { id: 'paymentMode', label: 'Payment Mode', width: 145, value: item => item.paymentMode },
    { id: 'date', label: 'Expense Date', width: 125, value: item => item.date },
    { id: 'amount', label: 'Amount (AED)', width: 135, value: item => item.amount, render: item => item.amount.toLocaleString() },
    { id: 'status', label: 'Status', width: 115, value: item => item.status, render: item => <span className="erp-listing-status">{item.status}</span> },
  ], []);
  const initialOutlet = outlets.find(item => item.id === selectedOutletId);
  return <RecordListing label="Expenses" stateKey="expenses-list" data={expenses} columns={columns} filterDefinitions={filters}
    initialFilters={initialOutlet ? { outlet: [initialOutlet.name] } : {}}
    actions={<FormButton icon={<Plus size={15} />} disabled={!outlets.length} onClick={() => setOpen(true)}>Record Expense</FormButton>}
    summary={records => <ListingSummary items={[{ label: 'Expense Vouchers', value: records.length, icon: <ReceiptText size={23} /> }, { label: 'Total Expenses', value: `AED ${records.reduce((sum, item) => sum + item.amount, 0).toLocaleString()}`, icon: <Wallet size={23} /> }]} />}>
    {open && <FormModal open title="Record Store Operational Expense" onClose={() => setOpen(false)} validateNative submitLabel="Submit Expense" onSubmit={event => {
      event.preventDefault(); const outlet = outlets.find(item => item.id === outletId); if (!outlet || !Number.isFinite(Number(amount)) || Number(amount) <= 0) return;
      addExpense({ voucherNo: `VCH-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`, outletId: outlet.id, outletName: outlet.name, category, amount: Number(amount), date: new Date().toISOString().slice(0, 10), paymentMode: payment, status: 'APPROVED', description: description.trim() || `${category} standard replenishment` });
      setAmount(''); setDescription(''); setOpen(false);
    }}><div className="erp-form-stack">
      <FormSelect label="Assigned Outlet" required value={outletId} onChange={event => setOutletId(event.target.value)} options={outlets.map(item => ({ value: item.id, label: `${item.code} - ${item.name}` }))} />
      <FormSelect label="Expense Category" required value={category} onChange={event => setCategory(event.target.value as Expense['category'])} options={options(categories)} />
      <FormField label="Voucher Amount (AED)" required type="number" min="0.01" step="0.01" value={amount} onChange={event => setAmount(event.target.value)} />
      <FormSelect label="Payment Mode" required value={payment} onChange={event => setPayment(event.target.value as Expense['paymentMode'])} options={options(payments)} />
      <FormField label="Description / Vendor Invoice Reference" value={description} onChange={event => setDescription(event.target.value)} />
    </div></FormModal>}
  </RecordListing>;
};
