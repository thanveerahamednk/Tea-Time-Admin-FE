import React, { useId, useRef, useState } from 'react';
import { Button, IconButton, Popover } from '@mui/material';
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { appColors } from '../../theme/tokens';
import './CommonDatePicker.css';

export interface CommonDatePickerProps {
  /** Local calendar dates in YYYY-MM-DD format. */
  value: string;
  onChange: (value: string) => void;
  label?: string;
  minDate?: string;
  maxDate?: string;
  disabled?: boolean;
  id?: string;
  placeholder?: string;
  showRelativeLabel?: boolean;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
}

export const toLocalDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const parseDate = (value: string) => new Date(`${value}T12:00:00`);
const monthStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1, 12);
const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, 12);
const addMonths = (date: Date, months: number) => {
  const first = new Date(date.getFullYear(), date.getMonth() + months, 1, 12);
  return new Date(first.getFullYear(), first.getMonth(), Math.min(date.getDate(), new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()), 12);
};
const formatDate = (date: Date) => new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const months = Array.from({ length: 12 }, (_, month) => new Intl.DateTimeFormat('en-GB', { month: 'long' }).format(new Date(2026, month, 1)));

/** Controlled, single-date picker with optional inclusive bounds and local-date values. */
export const CommonDatePicker: React.FC<CommonDatePickerProps> = ({
  value, onChange, label = 'Select date', minDate, maxDate, disabled = false,
  id: inputId, placeholder = 'Select date', showRelativeLabel = true,
  'aria-invalid': ariaInvalid, 'aria-describedby': ariaDescribedBy,
}) => {
  const id = useId();
  const calendarRef = useRef<HTMLDivElement>(null);
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const [viewDate, setViewDate] = useState(() => monthStart(value ? parseDate(value) : new Date()));
  const [focusedDate, setFocusedDate] = useState(value);
  const today = toLocalDateKey(new Date());
  const yesterday = toLocalDateKey(addDays(parseDate(today), -1));
  const isAllowed = (key: string) => (!minDate || key >= minDate) && (!maxDate || key <= maxDate);
  const clamp = (key: string) => minDate && key < minDate ? minDate : maxDate && key > maxDate ? maxDate : key;
  const monthAllowed = (date: Date) => {
    const last = toLocalDateKey(new Date(date.getFullYear(), date.getMonth() + 1, 0, 12));
    return (!minDate || last >= minDate) && (!maxDate || toLocalDateKey(monthStart(date)) <= maxDate);
  };
  const setMonth = (date: Date) => {
    setViewDate(monthStart(date));
    setFocusedDate(clamp(toLocalDateKey(date)));
  };
  const focusDay = () => calendarRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
  const selectDate = (key: string) => {
    if (!isAllowed(key)) return;
    onChange(key);
    setAnchor(null);
  };
  const onDayKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, date: Date) => {
    let next: Date;
    switch (event.key) {
      case 'ArrowLeft': next = addDays(date, -1); break;
      case 'ArrowRight': next = addDays(date, 1); break;
      case 'ArrowUp': next = addDays(date, -7); break;
      case 'ArrowDown': next = addDays(date, 7); break;
      case 'Home': next = addDays(date, -(date.getDay() + 6) % 7); break;
      case 'End': next = addDays(date, 6 - (date.getDay() + 6) % 7); break;
      case 'PageUp': next = addMonths(date, event.shiftKey ? -12 : -1); break;
      case 'PageDown': next = addMonths(date, event.shiftKey ? 12 : 1); break;
      default: return;
    }
    event.preventDefault();
    const key = clamp(toLocalDateKey(next));
    setMonth(parseDate(key));
    requestAnimationFrame(focusDay);
  };
  const firstDay = addDays(viewDate, -(viewDate.getDay() + 6) % 7);
  const days = Array.from({ length: 42 }, (_, index) => addDays(firstDay, index));
  const firstYear = minDate ? parseDate(minDate).getFullYear() : Math.min(1900, viewDate.getFullYear());
  const lastYear = maxDate ? parseDate(maxDate).getFullYear() : Math.max(new Date().getFullYear() + 20, viewDate.getFullYear());
  const years = Array.from({ length: Math.max(0, lastYear - firstYear + 1) }, (_, index) => firstYear + index);
  const colors = {
    '--date-primary': appColors.primary, '--date-border': appColors.divider,
    '--date-surface': appColors.paper, '--date-muted': appColors.muted,
    '--date-text': appColors.text, '--date-hover': appColors.hover,
  } as React.CSSProperties;
  const displayLabel = `${value === today ? 'Today' : value === yesterday ? 'Yesterday' : ''}`;

  return <>
    <Button id={inputId} variant="outlined" className="erp-date-trigger" style={colors} disabled={disabled}
      startIcon={<CalendarDays size={16} />} endIcon={<ChevronDown size={14} />}
      aria-label={`${label}: ${value ? formatDate(parseDate(value)) : placeholder}`} aria-haspopup="dialog"
      aria-invalid={ariaInvalid} aria-describedby={ariaDescribedBy}
      aria-expanded={Boolean(anchor)} aria-controls={anchor ? `${id}-calendar` : undefined}
      onClick={event => {
        const key = clamp(value || today);
        setMonth(parseDate(key));
        setAnchor(event.currentTarget);
      }}>
      {showRelativeLabel && displayLabel && <span className="erp-date-relative">{displayLabel}<span aria-hidden="true"> · </span></span>}
      <span>{value ? formatDate(parseDate(value)) : placeholder}</span>
    </Button>
    <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      marginThreshold={12} slotProps={{ paper: { className: 'erp-date-paper', style: colors }, transition: { onEntered: focusDay } }}>
      <div className="erp-date-dialog" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} id={`${id}-calendar`}>
        <header className="erp-date-heading"><span id={`${id}-title`}>{label}</span>
          <IconButton size="small" aria-label="Close calendar" onClick={() => setAnchor(null)}><X size={16} /></IconButton>
        </header>
        <div className="erp-date-shortcuts">
          <button type="button" disabled={!isAllowed(today)} onClick={() => selectDate(today)}>Today</button>
          <button type="button" disabled={!isAllowed(yesterday)} onClick={() => selectDate(yesterday)}>Yesterday</button>
        </div>
        <div className="erp-date-month-navigation">
          <IconButton size="small" aria-label="Previous month" disabled={!monthAllowed(addMonths(viewDate, -1))}
            onClick={() => setMonth(addMonths(parseDate(focusedDate), -1))}><ChevronLeft size={17} /></IconButton>
          <div className="erp-date-month-selects">
            <select aria-label="Month" value={viewDate.getMonth()} onChange={event => setMonth(new Date(viewDate.getFullYear(), Number(event.target.value), 1, 12))}>
              {months.map((month, index) => <option key={month} value={index} disabled={!monthAllowed(new Date(viewDate.getFullYear(), index, 1, 12))}>{month}</option>)}
            </select>
            <select aria-label="Year" value={viewDate.getFullYear()} onChange={event => {
              const next = toLocalDateKey(new Date(Number(event.target.value), viewDate.getMonth(), 1, 12));
              setMonth(parseDate(clamp(next)));
            }}>{years.map(year => <option key={year} value={year}>{year}</option>)}</select>
          </div>
          <IconButton size="small" aria-label="Next month" disabled={!monthAllowed(addMonths(viewDate, 1))}
            onClick={() => setMonth(addMonths(parseDate(focusedDate), 1))}><ChevronRight size={17} /></IconButton>
        </div>
        <div className="erp-date-grid" ref={calendarRef}>
          <table role="grid" aria-label={new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(viewDate)}>
            <thead><tr>{weekdays.map(day => <th scope="col" key={day}>{day}</th>)}</tr></thead>
            <tbody>{Array.from({ length: 6 }, (_, week) => <tr key={week}>{days.slice(week * 7, week * 7 + 7).map(date => {
              const key = toLocalDateKey(date);
              const outside = date.getMonth() !== viewDate.getMonth();
              return <td key={key} aria-selected={key === value}>
                <button type="button" data-date={key} tabIndex={key === focusedDate ? 0 : -1} disabled={!isAllowed(key)}
                  className={`erp-date-day${outside ? ' is-outside' : ''}${key === value ? ' is-selected' : ''}${key === today ? ' is-today' : ''}`}
                  aria-label={new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date)}
                  aria-current={key === today ? 'date' : undefined} onKeyDown={event => onDayKeyDown(event, date)}
                  onFocus={() => setFocusedDate(key)} onClick={() => selectDate(key)}>{date.getDate()}</button>
              </td>;
            })}</tr>)}</tbody>
          </table>
        </div>
        <footer className="erp-date-footer">{value ? formatDate(parseDate(value)) : 'No date selected'}<span>Selected date</span></footer>
      </div>
    </Popover>
  </>;
};

export default CommonDatePicker;
