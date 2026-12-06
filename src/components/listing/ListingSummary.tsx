import type { ReactNode } from 'react';
import { ChartNoAxesCombined } from 'lucide-react';

export const ListingSummary = ({ items }: { items: { label: string; value: ReactNode; icon?: ReactNode }[] }) => (
  <div className="erp-listing-summary">{items.map(item => <div key={item.label}><span className="erp-listing-card-icon" aria-hidden="true">{item.icon ?? <ChartNoAxesCombined size={22} />}</span><dl><dt>{item.label}</dt><dd>{item.value}</dd></dl></div>)}</div>
);

export const RecordDetails = ({ items }: { items: { label: string; value: ReactNode }[] }) => (
  <dl className="erp-record-details">{items.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value ?? '—'}</dd></div>)}</dl>
);
