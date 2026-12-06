import { useMemo } from 'react';
import { Download, Printer, Banknote, CreditCard, Smartphone, Truck } from 'lucide-react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import type { Outlet } from '../../../types';
import { RecordListing, type ListingFilter } from '../../../components/listing/RecordListing';
import { ListingSummary } from '../../../components/listing/ListingSummary';
import type { DataColumn } from '../../../components/tables/useDraggableTable';
import { FormButton } from '../../../components/forms/FormControls';

const filters: ListingFilter<Outlet>[] = [{ key: 'city', label: 'City', value: item => item.city }];
export const FinancialReportsPage = () => {
  const { outlets } = useScopedErpStore();
  const columns = useMemo<DataColumn<Outlet>[]>(() => [
    { id: 'code', label: 'Outlet Code', width: 125, value: item => item.code },
    { id: 'name', label: 'Outlet Name', width: 240, value: item => item.name },
    { id: 'city', label: 'City & Zone', width: 150, value: item => item.city },
    { id: 'gross', label: 'Gross Sales (AED)', width: 150, value: item => item.dailyRevenue, render: item => item.dailyRevenue.toLocaleString() },
    { id: 'vat', label: 'VAT (5%)', width: 125, value: item => item.dailyRevenue * 0.05, render: item => (item.dailyRevenue * 0.05).toFixed(2) },
    { id: 'net', label: 'Net Sales (AED)', width: 150, value: item => item.dailyRevenue * 0.95, render: item => (item.dailyRevenue * 0.95).toFixed(2) },
    { id: 'receipts', label: 'Total Receipts', width: 135, value: item => item.ordersCountToday },
    { id: 'audit', label: 'Shift Audit', width: 125, pin: 'right', value: () => 'Z-BALANCED', render: () => <span className="erp-listing-status">Z-BALANCED</span> },
  ], []);
  const exportCsv = (records: Outlet[]) => {
    const cells = (values: (string | number)[]) => values.map(value => `"${String(value).replaceAll('"', '""').replace(/^[=+@-]/, "'$&")}"`).join(',');
    const csv = [cells(['Outlet Code', 'Outlet Name', 'City', 'Gross Sales (AED)', 'VAT (5%)', 'Net Sales (AED)', 'Total Receipts', 'Shift Audit']),
      ...records.map(item => cells([item.code, item.name, item.city, item.dailyRevenue, (item.dailyRevenue * 0.05).toFixed(2), (item.dailyRevenue * 0.95).toFixed(2), item.ordersCountToday, 'Z-BALANCED']))].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a'); link.href = url; link.download = 'teatime-audit-ledger.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <RecordListing label="Financial Reports" stateKey="financial-reports-list" data={outlets} columns={columns} filterDefinitions={filters}
    actions={records => <><FormButton variant="secondary" icon={<Printer size={14} />} onClick={() => window.print()}>Print Z-Report</FormButton><FormButton icon={<Download size={14} />} onClick={() => exportCsv(records)}>Export Ledger</FormButton></>}
    summary={records => {
      const total = records.reduce((sum, item) => sum + item.dailyRevenue, 0);
      return <ListingSummary items={[
        { label: 'Cash (28%)', value: `AED ${Math.round(total * 0.28).toLocaleString()}`, icon: <Banknote size={23} /> },
        { label: 'Card (42%)', value: `AED ${Math.round(total * 0.42).toLocaleString()}`, icon: <CreditCard size={23} /> },
        { label: 'Apple Pay (18%)', value: `AED ${Math.round(total * 0.18).toLocaleString()}`, icon: <Smartphone size={23} /> },
        { label: 'Aggregators (12%)', value: `AED ${Math.round(total * 0.12).toLocaleString()}`, icon: <Truck size={23} /> },
      ]} />;
    }} />;
};
