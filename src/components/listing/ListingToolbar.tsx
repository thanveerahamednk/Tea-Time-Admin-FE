import type { ReactNode } from 'react';
import { Search } from 'lucide-react';
import './listing.css';

interface ListingToolbarProps {
  search: string; onSearchChange: (value: string) => void; searchLabel: string;
  placeholder?: string; filters?: ReactNode; actions?: ReactNode; className?: string;
}

export const ListingToolbar = ({ search, onSearchChange, searchLabel, placeholder = 'Search all columns…', filters, actions, className = '' }: ListingToolbarProps) => (
  <div className={`erp-listing-toolbar erp-table-toolbar ${className}`}>
    <label className="erp-listing-search erp-table-search"><Search size={14} aria-hidden="true" />
      <input type="search" aria-label={searchLabel} placeholder={placeholder} value={search} onChange={event => onSearchChange(event.target.value)} />
    </label>
    {filters}<div className="erp-listing-toolbar-spacer erp-table-toolbar-spacer" />{actions}
  </div>
);
