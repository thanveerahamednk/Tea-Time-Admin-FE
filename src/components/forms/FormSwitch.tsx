import { formThemeStyle } from './FormControls';

interface FormSwitchProps { label: string; checked: boolean; onChange: (value: boolean) => void; disabled?: boolean; compact?: boolean }

export const FormSwitch = ({ label, checked, onChange, disabled = false, compact = false }: FormSwitchProps) => (
  <label className="erp-form-switch" style={formThemeStyle}>
    <span className={compact ? 'erp-form-visually-hidden' : undefined}>{label}</span><input type="checkbox" role="switch" aria-label={label} checked={checked} onChange={event => onChange(event.target.checked)} disabled={disabled} />
    <i aria-hidden="true" /><small>{checked ? 'Active' : 'Inactive'}</small>
  </label>
);
