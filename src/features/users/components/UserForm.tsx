import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { FormField, FormSelect } from '../../../components/forms/FormControls';
import { FormMultiSelect } from '../../../components/forms/FormMultiSelect';
import { FormSwitch } from '../../../components/forms/FormSwitch';
import { FormModal } from '../../../components/forms/FormModal';
import { useErpStore } from '../../../stores/useErpStore';
import { useAuthStore } from '../../../stores/useAuthStore';
import type { SystemUser } from '../../../types';

interface UserFormProps { existing?: SystemUser; onClose: () => void; onSaved: () => void }

export const UserForm = ({ existing, onClose, onSaved }: UserFormProps) => {
  const { employees, outlets, roles, users, saveUser } = useErpStore();
  const actor = useAuthStore(state => state.user);
  const [employeeId, setEmployeeId] = useState(existing?.employeeId ?? '');
  const [username, setUsername] = useState(existing?.username ?? existing?.name ?? '');
  const [roleId, setRoleId] = useState(existing?.role ?? '');
  const [outletIds, setOutletIds] = useState<string[]>(existing?.allOutlets ? outlets.map(outlet => outlet.id) : existing?.outletIds ?? []);
  const [active, setActive] = useState(existing ? existing.status === 'ACTIVE' : true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const employee = employees.find(item => item.id === employeeId);
  const email = employee?.email ?? '';
  const clearError = (key: string) => setErrors(previous => ({ ...previous, [key]: '' }));
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const form = event.currentTarget;
    const schema = z.object({
      employeeId: z.string().refine(id => employees.some(item => item.id === id), 'Select an employee.')
        .refine(id => !users.some(item => item.id !== existing?.id && item.employeeId === id), 'This employee already has a user account.'),
      username: z.string().trim().min(1, 'Enter a user name.').max(60, 'Use 60 characters or fewer.').regex(/^[a-zA-Z0-9._-]+$/, 'Use letters, numbers, dots, underscores, or hyphens.')
        .refine(name => !users.some(item => item.id !== existing?.id && (item.username ?? item.name).toLowerCase() === name.toLowerCase()), 'This user name already exists.'),
      roleId: z.string().refine(id => roles.some(item => item.id === id && item.active), 'Select an active role.'),
      email: z.string().email('The selected employee needs a valid email address.')
        .refine(value => !users.some(item => item.id !== existing?.id && item.email.toLowerCase() === value.toLowerCase()), 'This email already has a user account.'),
      outletIds: z.array(z.string()).min(1, 'Select at least one outlet.').refine(ids => ids.every(id => outlets.some(outlet => outlet.id === id)), 'Select valid outlets.'),
    });
    const result = schema.safeParse({ employeeId, username, roleId, email, outletIds });
    if (!result.success) {
      const next: Record<string, string> = {};
      result.error.issues.forEach(issue => { const key = String(issue.path[0]); if (!next[key]) next[key] = issue.message; });
      setErrors(next); requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()); return;
    }
    saveUser({ id: existing?.id ?? crypto.randomUUID(), name: employee!.name, employeeId, username: result.data.username,
      email, role: roleId, outletIds: [...new Set(outletIds)], assignedScope: outlets.filter(outlet => outletIds.includes(outlet.id)).map(outlet => outlet.name).join(', '),
      status: active ? 'ACTIVE' : 'SUSPENDED', lastLogin: existing?.lastLogin ?? 'Never', twoFactorEnabled: existing?.twoFactorEnabled ?? false,
      createdAt: existing?.createdAt ?? new Date().toISOString(), createdBy: existing?.createdBy ?? actor?.name,
    });
    onSaved();
  };
  return <FormModal open title={existing ? 'Edit User' : 'New User'} onClose={onClose} onSubmit={submit}>
    <div className="erp-form-stack">
      <FormSelect id="user-employee" label="Name" required autoFocus value={employeeId} error={errors.employeeId} placeholder="Select employee"
        options={employees.map(item => ({ value: item.id, label: `${item.empCode} · ${item.name}`, disabled: users.some(user => user.id !== existing?.id && user.employeeId === item.id) }))}
        onChange={event => {
          const selected = employees.find(item => item.id === event.target.value);
          setEmployeeId(event.target.value); setOutletIds(selected ? [selected.outletId] : []);
          if (!existing) setUsername(selected?.name.toLowerCase().replace(/[^a-z0-9\s._-]/g, '').trim().replace(/\s+/g, '.') ?? '');
          clearError('employeeId'); clearError('email'); clearError('outletIds'); clearError('username');
        }} />
      <h3 className="erp-form-section-label">User Details</h3>
      <FormField label="Contact Number" value={employee?.phone ?? ''} readOnly />
      <FormField label="Email Address" value={email} readOnly error={errors.email} />
      <FormField label="Employee Outlet" value={employee?.outletName ?? ''} readOnly />
      <h3 className="erp-form-section-label">Security Info</h3>
      <FormField id="user-name" label="User Name" required value={username} maxLength={60} error={errors.username} onChange={event => { setUsername(event.target.value); clearError('username'); }} />
      <FormSelect id="user-role" label="Role Name" required value={roleId} error={errors.roleId} placeholder="Select role"
        options={roles.filter(role => role.active || role.id === roleId).map(role => ({ value: role.id, label: role.name, disabled: !role.active }))}
        onChange={event => { setRoleId(event.target.value); clearError('roleId'); }} />
      <FormMultiSelect id="user-outlets" label="Office Outlets" required placeholder="Select accessible outlets…" value={outletIds} error={errors.outletIds}
        options={outlets.map(outlet => ({ value: outlet.id, label: outlet.name }))} onChange={ids => { setOutletIds(ids); clearError('outletIds'); }} />
      <FormSwitch label="Status" checked={active} disabled={existing?.email === actor?.email} onChange={setActive} />
    </div>
  </FormModal>;
};
