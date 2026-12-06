import React, { useId, useState } from 'react';
import { Box, Button, Chip, IconButton, Popover, type SxProps, type Theme } from '@mui/material';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { appColors } from '../../theme/tokens';
import './CommonFilter.css';

export type FilterValue = string | number;
export type SelectedFilters = Record<string, FilterValue[]>;

export interface FilterOption {
  id: FilterValue;
  title: string;
  description?: string;
  disabled?: boolean;
}

export interface FilterConfig {
  key: string;
  label: string;
  options: FilterOption[];
  icon?: React.ReactNode;
  selectionMode?: 'single' | 'multiple';
}

export interface CommonFilterProps {
  filters: FilterConfig[];
  selectedFilters: SelectedFilters;
  onFilterChange: (filterKey: string, selectedIds: FilterValue[]) => void;
  /** Supply this to reset controlled filter state in one update. */
  onClearAll?: () => void;
  label?: string;
  showSummary?: boolean;
  disabled?: boolean;
  sx?: SxProps<Theme>;
}

/**
 * Controlled, reusable filter picker. Empty selections mean no restriction.
 * Groups default to multiple selection; set selectionMode to 'single' for radio options.
 * Usage: <CommonFilter filters={groups} selectedFilters={values}
 *   onFilterChange={(key, ids) => setValues(prev => ({ ...prev, [key]: ids }))} />
 */
export const CommonFilter: React.FC<CommonFilterProps> = ({
  filters, selectedFilters, onFilterChange, onClearAll, label = 'Filters',
  showSummary = true, disabled = false, sx,
}) => {
  const id = useId();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [activeKey, setActiveKey] = useState(filters[0]?.key);
  const [search, setSearch] = useState('');
  const activeFilter = filters.find(filter => filter.key === activeKey) ?? filters[0];
  const totalSelected = filters.reduce((sum, filter) => sum + (selectedFilters[filter.key]?.length ?? 0), 0);
  const currentValues = activeFilter ? selectedFilters[activeFilter.key] ?? [] : [];
  const matches = activeFilter?.options.filter(option =>
    `${option.title} ${option.description ?? ''}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())) ?? [];
  const colors = {
    '--filter-primary': appColors.primary, '--filter-border': appColors.divider,
    '--filter-surface': appColors.paper, '--filter-muted': appColors.muted,
    '--filter-text': appColors.text, '--filter-hover': appColors.hover,
    '--filter-sidebar': appColors.background,
  } as React.CSSProperties;

  const close = () => { setAnchorEl(null); setSearch(''); };
  const clearAll = () => {
    if (onClearAll) onClearAll();
    else filters.forEach(filter => onFilterChange(filter.key, []));
  };
  const toggleOption = (option: FilterOption, checked: boolean) => {
    if (!activeFilter || option.disabled) return;
    const next = activeFilter.selectionMode === 'single' ? [option.id]
      : checked ? [...new Set([...currentValues, option.id])] : currentValues.filter(value => value !== option.id);
    onFilterChange(activeFilter.key, next);
  };

  return (
    <Box className="erp-filter" style={colors} sx={sx}>
      <Button variant="outlined" size="small" className="erp-filter-trigger"
        startIcon={<SlidersHorizontal size={17} />} disabled={disabled || filters.length === 0}
        aria-label={totalSelected ? `${label}, ${totalSelected} active selections` : label}
        aria-haspopup="dialog" aria-expanded={Boolean(anchorEl)} aria-controls={anchorEl ? `${id}-dialog` : undefined}
        onClick={event => { setAnchorEl(event.currentTarget); setSearch(''); }}>
        {label}{totalSelected > 0 && <span className="erp-filter-total">{totalSelected}</span>}
      </Button>

      {showSummary && filters.filter(filter => selectedFilters[filter.key]?.length).map(filter => {
        const values = selectedFilters[filter.key];
        const valueLabel = values.length === 1
          ? filter.options.find(option => option.id === values[0])?.title ?? String(values[0])
          : `${values.length} selected`;
        const summary = `${filter.label}: ${valueLabel}`;
        return <Chip key={filter.key} label={summary} title={summary} size="small" className="erp-filter-summary"
          disabled={disabled} deleteIcon={<X size={13} aria-label={`Clear ${filter.label}`} />}
          onDelete={() => onFilterChange(filter.key, [])} />;
      })}

      <Popover open={Boolean(anchorEl) && filters.length > 0} anchorEl={anchorEl} onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }} transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        marginThreshold={12} slotProps={{ paper: { className: 'erp-filter-paper', style: colors } }}>
        {activeFilter && <div className="erp-filter-dialog" id={`${id}-dialog`} role="dialog" aria-modal="true" aria-labelledby={`${id}-title`}>
          <div className="erp-filter-sidebar">
            <div className="erp-filter-sidebar-heading"><SlidersHorizontal size={15} /><span id={`${id}-title`}>{label}</span></div>
            <div className="erp-filter-groups" aria-label="Filter groups">
              {filters.map(filter => <button key={filter.key} type="button"
                className={`erp-filter-group${filter.key === activeFilter.key ? ' is-active' : ''}`}
                aria-pressed={filter.key === activeFilter.key} aria-controls={`${id}-options`}
                onClick={() => { setActiveKey(filter.key); setSearch(''); }}>
                {filter.icon && <span className="erp-filter-group-icon" aria-hidden="true">{filter.icon}</span>}
                <span>{filter.label}</span>
                {Boolean(selectedFilters[filter.key]?.length) && <span className="erp-filter-group-count">{selectedFilters[filter.key].length}</span>}
              </button>)}
            </div>
            <div className="erp-filter-sidebar-footer"><button type="button" onClick={clearAll} disabled={totalSelected === 0}>Clear all</button></div>
          </div>

          <div className="erp-filter-details" id={`${id}-options`}>
            <div className="erp-filter-details-heading">
              <h3>{activeFilter.label}</h3>
              <IconButton size="small" aria-label="Close filters" onClick={close}><X size={17} /></IconButton>
            </div>
            <div className="erp-filter-search"><Search size={15} aria-hidden="true" />
              <input key={activeFilter.key} type="search" autoFocus value={search}
                aria-label={`Search ${activeFilter.label.toLowerCase()}`} placeholder={`Search ${activeFilter.label.toLowerCase()}…`}
                onChange={event => setSearch(event.target.value)} />
            </div>
            <div className="erp-filter-options" role="group" aria-label={`${activeFilter.label} options`}>
              {matches.map(option => <label key={`${typeof option.id}:${option.id}`} className={`erp-filter-option${option.disabled ? ' is-disabled' : ''}`}>
                <input type={activeFilter.selectionMode === 'single' ? 'radio' : 'checkbox'}
                  name={`${id}-${activeFilter.key}`} checked={currentValues.includes(option.id)} disabled={option.disabled}
                  onChange={event => toggleOption(option, event.target.checked)} />
                <span className="erp-filter-option-copy"><span>{option.title}</span>{option.description && <small>{option.description}</small>}</span>
              </label>)}
              {matches.length === 0 && <p className="erp-filter-empty" role="status">{search.trim() ? 'No matching options.' : 'No options available.'}</p>}
            </div>
            <div className="erp-filter-details-footer"><span>{currentValues.length ? `${currentValues.length} selected` : 'All included'}</span>
              <button type="button" disabled={currentValues.length === 0} onClick={() => onFilterChange(activeFilter.key, [])}>Clear</button>
            </div>
          </div>
        </div>}
      </Popover>
    </Box>
  );
};

export default CommonFilter;
