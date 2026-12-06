import React, { useId } from 'react';
import { Dialog, IconButton } from '@mui/material';
import { X } from 'lucide-react';
import { FormButton, formThemeStyle } from './FormControls';

interface FormModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
  children: React.ReactNode;
  submitLabel?: string;
  cancelLabel?: string;
  readOnly?: boolean;
  submitDisabled?: boolean;
  validateNative?: boolean;
}

/** A scrollable form body with a fixed header and action footer. */
export const FormModal = ({ open, title, onClose, onSubmit, children, submitLabel = 'Save', cancelLabel = 'Cancel', readOnly = false, submitDisabled = false, validateNative = false }: FormModalProps) => {
  const id = useId();
  return <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" aria-labelledby={id}
    slotProps={{ paper: { className: 'erp-form-modal', style: formThemeStyle } }}>
    <header className="erp-form-modal-header"><h2 id={id}>{title}</h2>
      <IconButton size="small" aria-label={`Close ${title.toLowerCase()}`} onClick={onClose}><X size={19} /></IconButton>
    </header>
    <form className="erp-form-modal-form" onSubmit={onSubmit ?? (event => event.preventDefault())} noValidate={!validateNative}>
      <div className="erp-form-modal-body">{children}</div>
      <footer className="erp-form-modal-footer">
        <FormButton variant="secondary" onClick={onClose}>{readOnly ? 'Close' : cancelLabel}</FormButton>
        {!readOnly && <FormButton type="submit" disabled={submitDisabled}>{submitLabel}</FormButton>}
      </footer>
    </form>
  </Dialog>;
};
