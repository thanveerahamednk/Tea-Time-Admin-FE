import React, { useId } from 'react';
import { appColors } from '../../theme/tokens';
import { CommonDatePicker, type CommonDatePickerProps } from '../widgets/CommonDatePicker';
import './forms.css';

export const formThemeStyle = {
  '--form-primary': appColors.primary, '--form-primary-dark': appColors.primaryDark,
  '--form-border': appColors.divider, '--form-surface': appColors.paper,
  '--form-text': appColors.text, '--form-muted': appColors.muted,
  '--form-hover': appColors.hover, '--form-background': appColors.background,
  '--form-card-border': appColors.dashboardBorder,
} as React.CSSProperties;

interface FieldLabelProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

export const FormFieldShell = ({ id, label, required, error, children }: FieldLabelProps) => (
  <div className={`erp-form-field${error ? ' has-error' : ''}`} style={formThemeStyle}>
    <label htmlFor={id}>{label}{required && <span className="erp-form-required"> *</span>}</label>
    {children}
    {error && <p id={`${id}-error`} className="erp-form-error" role="alert">{error}</p>}
  </div>
);

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };
export const FormField = ({ id: suppliedId, label, error, required, ...props }: InputProps) => {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  return <FormFieldShell id={id} label={label} required={required} error={error}>
    <input {...props} id={id} required={required} className="erp-form-input"
      aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : props['aria-describedby']} />
  </FormFieldShell>;
};

export interface FormOption { value: string; label: string; disabled?: boolean }
type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string; error?: string; options: FormOption[]; placeholder?: string;
};
export const FormSelect = ({ id: suppliedId, label, error, required, options, placeholder = 'Select…', ...props }: SelectProps) => {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  return <FormFieldShell id={id} label={label} required={required} error={error}>
    <select {...props} id={id} required={required} className="erp-form-input"
      aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : props['aria-describedby']}>
      <option value="" disabled={required}>{placeholder}</option>
      {options.map(option => <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}
    </select>
  </FormFieldShell>;
};

type DateFieldProps = CommonDatePickerProps & { label: string; required?: boolean; error?: string };
export const FormDateField = ({ label, required, error, id: suppliedId, ...props }: DateFieldProps) => {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  return <FormFieldShell id={id} label={label} required={required} error={error}>
    <CommonDatePicker {...props} id={id} label={label} showRelativeLabel={false}
      aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
  </FormFieldShell>;
};

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'quiet'; icon?: React.ReactNode;
};
export const FormButton = ({ variant = 'primary', icon, children, className = '', type = 'button', style, ...props }: ButtonProps) => (
  <button {...props} type={type} style={{ ...formThemeStyle, ...style }} className={`erp-form-button is-${variant} ${className}`}>
    {icon}{children}
  </button>
);
