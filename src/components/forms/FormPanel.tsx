import type { FormEventHandler, ReactNode } from 'react';
import { FormButton, formThemeStyle } from './FormControls';

/** Inline counterpart to FormModal, using the same fields, body spacing, and footer. */
export const FormPanel = ({ title, onSubmit, children, submitLabel = 'Save Changes' }: {
  title: string; onSubmit: FormEventHandler<HTMLFormElement>; children: ReactNode; submitLabel?: string;
}) => <form className="erp-form-panel" style={formThemeStyle} aria-label={title} onSubmit={onSubmit}>
  <header className="erp-form-modal-header"><h2>{title}</h2></header>
  <div className="erp-form-modal-body">{children}</div>
  <footer className="erp-form-modal-footer"><FormButton type="submit">{submitLabel}</FormButton></footer>
</form>;
