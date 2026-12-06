import { useState } from 'react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import { useErpStore } from '../../../stores/useErpStore';
import type { OutletFormat, OutletStatus } from '../../../types';
import { FormModal } from '../../../components/forms/FormModal';
import { FormField, FormSelect } from '../../../components/forms/FormControls';

const regions = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Al Ain', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain', 'Riyadh, KSA', 'Doha, Qatar', 'Muscat, Oman'];
const formats: OutletFormat[] = ['Drive-Thru', 'High-Street Cafe', 'Mall Outlet', 'Express Kiosk'];
const statuses: OutletStatus[] = ['OPERATIONAL', 'PEAK_HOURS', 'MAINTENANCE', 'OFFLINE'];
const options = (values: string[]) => values.map(value => ({ value, label: value.replaceAll('_', ' ') }));

export const CreateOutletModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const { addOutlet } = useScopedErpStore();
  const allOutlets = useErpStore(state => state.outlets);
  const [form, setForm] = useState({ code: `TT-DXB-${String(allOutlets.length + 1).padStart(2, '0')}`, name: '', region: 'Dubai', city: 'Dubai',
    format: 'High-Street Cafe' as OutletFormat, status: 'OPERATIONAL' as OutletStatus, managerName: '', phone: '+971 4 330 0000', openingHours: '06:00 AM - 02:00 AM', dailyTarget: '14000', seatingCapacity: '24' });
  const [error, setError] = useState('');
  const change = (key: keyof typeof form, value: string) => setForm(previous => ({ ...previous, [key]: value }));
  return <FormModal open={open} title="New Outlet" onClose={onClose} validateNative onSubmit={event => {
    event.preventDefault();
    if (!form.code.trim() || !form.name.trim() || !form.managerName.trim() || !form.phone.trim()) { setError('Complete the required fields.'); return; }
    if (allOutlets.some(item => item.code.toLowerCase() === form.code.trim().toLowerCase())) { setError('Outlet code already exists.'); return; }
    if (!Number.isFinite(Number(form.dailyTarget)) || Number(form.dailyTarget) <= 0 || !Number.isFinite(Number(form.seatingCapacity)) || Number(form.seatingCapacity) < 0) return;
    addOutlet({ ...form, id: `out-${crypto.randomUUID()}`, code: form.code.trim().toUpperCase(), name: form.name.trim(), managerName: form.managerName.trim(), phone: form.phone.trim(), dailyTarget: Number(form.dailyTarget), seatingCapacity: Number(form.seatingCapacity), dailyRevenue: 0, ordersCountToday: 0, activeOrders: 0, averageBrewTimeMinutes: 2.5, stockHealthPercentage: 100 }); onClose();
  }}><div className="erp-form-stack">
    {error && <p className="erp-form-error" role="alert">{error}</p>}
    <FormField label="Outlet Code" required value={form.code} onChange={event => change('code', event.target.value)} />
    <FormField label="Outlet Name" required value={form.name} onChange={event => change('name', event.target.value)} />
    <FormSelect label="Region" required value={form.region} onChange={event => change('region', event.target.value)} options={options(regions)} />
    <FormField label="City" required value={form.city} onChange={event => change('city', event.target.value)} />
    <FormSelect label="Outlet Format" required value={form.format} onChange={event => change('format', event.target.value)} options={options(formats)} />
    <FormSelect label="Status" required value={form.status} onChange={event => change('status', event.target.value)} options={options(statuses)} />
    <FormField label="Store Manager" required value={form.managerName} onChange={event => change('managerName', event.target.value)} />
    <FormField label="Contact Phone" required type="tel" value={form.phone} onChange={event => change('phone', event.target.value)} />
    <FormField label="Opening Hours" value={form.openingHours} onChange={event => change('openingHours', event.target.value)} />
    <FormField label="Daily Revenue Target (AED)" required type="number" min="0.01" step="0.01" value={form.dailyTarget} onChange={event => change('dailyTarget', event.target.value)} />
    <FormField label="Seating Capacity" required type="number" min="0" step="1" value={form.seatingCapacity} onChange={event => change('seatingCapacity', event.target.value)} />
  </div></FormModal>;
};
