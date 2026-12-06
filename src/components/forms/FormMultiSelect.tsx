import { useId } from 'react';
import { Autocomplete, Checkbox, TextField } from '@mui/material';
import { FormButton, FormFieldShell, type FormOption } from './FormControls';

interface FormMultiSelectProps {
  id?: string; label: string; options: FormOption[]; value: string[]; onChange: (values: string[]) => void;
  required?: boolean; error?: string; disabled?: boolean; placeholder?: string;
}

export const FormMultiSelect = ({ id: suppliedId, label, options, value, onChange, required, error, disabled, placeholder = 'Select options…' }: FormMultiSelectProps) => {
  const generatedId = useId(), id = suppliedId ?? generatedId;
  return <FormFieldShell id={id} label={label} required={required} error={error}>
    <Autocomplete multiple disableCloseOnSelect size="small" className="erp-form-multi-select" disabled={disabled}
      options={options} getOptionLabel={option => option.label} getOptionDisabled={option => Boolean(option.disabled)}
      isOptionEqualToValue={(option, selected) => option.value === selected.value}
      value={options.filter(option => value.includes(option.value))} onChange={(_, selected) => onChange(selected.map(option => option.value))}
      renderOption={(props, option, { selected }) => { const { key, ...rest } = props; return <li key={key} {...rest}>
        <Checkbox checked={selected} size="small" tabIndex={-1} disableRipple />{option.label}
      </li>; }}
      renderInput={params => <TextField id={id} placeholder={value.length ? undefined : placeholder} error={Boolean(error)}
        slotProps={{ input: params.slotProps.input, htmlInput: { ...params.slotProps.htmlInput, id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined } }} />} />
    <div className="erp-form-multi-actions">
      <FormButton variant="quiet" disabled={disabled} onClick={() => onChange(options.filter(option => !option.disabled).map(option => option.value))}>Select all</FormButton>
      <FormButton variant="quiet" disabled={disabled || !value.length} onClick={() => onChange([])}>Clear</FormButton>
    </div>
  </FormFieldShell>;
};
