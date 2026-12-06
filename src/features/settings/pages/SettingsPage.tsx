import { useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { FormPanel } from '../../../components/forms/FormPanel';
import { FormField } from '../../../components/forms/FormControls';
import { FormSwitch } from '../../../components/forms/FormSwitch';

export const SettingsPage = () => {
  const [saved, setSaved] = useState(false);
  const [companyName, setCompanyName] = useState('Tea Time Trading LLC');
  const [taxRate, setTaxRate] = useState('5.0');
  const [autoReorder, setAutoReorder] = useState(true);
  const [driveThruAlertMinutes, setDriveThruAlertMinutes] = useState('3.0');
  const [commissaryLeadDays, setCommissaryLeadDays] = useState('2');
  return <FormPanel title="ERP Configuration" onSubmit={event => { event.preventDefault(); setSaved(true); }}>
    <div className="erp-form-stack">
      <h3 className="erp-form-section-label">Taxation & Corporate Entity</h3>
      <FormField label="Corporate Entity Registered Name" required value={companyName} onChange={event => setCompanyName(event.target.value)} />
      <FormField label="Standard VAT Rate (%)" required type="number" min="0" max="100" step="0.1" value={taxRate} onChange={event => setTaxRate(event.target.value)} />
      <h3 className="erp-form-section-label">Supply Chain Automation</h3>
      <FormSwitch label="Auto-Generate Commissary Replenishment Transfers" checked={autoReorder} onChange={setAutoReorder} />
      <FormField label="Drive-Thru Delay Escalation Alert (Minutes)" required type="number" min="0.1" step="0.1" value={driveThruAlertMinutes} onChange={event => setDriveThruAlertMinutes(event.target.value)} />
      <FormField label="Commissary Dispatch Lead Time (Days)" required type="number" min="0" step="1" value={commissaryLeadDays} onChange={event => setCommissaryLeadDays(event.target.value)} />
    </div>
    <Snackbar open={saved} autoHideDuration={3000} onClose={() => setSaved(false)}><Alert severity="success" onClose={() => setSaved(false)}>Demo settings updated.</Alert></Snackbar>
  </FormPanel>;
};
