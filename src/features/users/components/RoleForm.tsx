import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { ChevronRight } from 'lucide-react';
import { FormField } from '../../../components/forms/FormControls';
import { FormSwitch } from '../../../components/forms/FormSwitch';
import { FormModal } from '../../../components/forms/FormModal';
import { useErpStore } from '../../../stores/useErpStore';
import { useAuthStore } from '../../../stores/useAuthStore';
import { navigationItems } from '../../layout/navigation';
import type { SystemRole } from '../../../types';

interface RoleFormProps { existing?: SystemRole; onClose: () => void; onSaved: () => void }

export const RoleForm = ({ existing, onClose, onSaved }: RoleFormProps) => {
  const { roles, saveRole } = useErpStore();
  const actor = useAuthStore(state => state.user);
  const [name, setName] = useState(existing?.name ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [active, setActive] = useState(existing?.active ?? true);
  const [paths, setPaths] = useState(existing?.screenPaths ?? []);
  const [screen, setScreen] = useState(navigationItems[0].path);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const protectedRole = existing?.id === 'SUPER_ADMIN';
  const currentScreen = navigationItems.find(item => item.path === screen)!;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const form = event.currentTarget;
    const result = z.object({
      name: z.string().trim().min(1, 'Enter a role name.').max(60, 'Use 60 characters or fewer.')
        .refine(value => !roles.some(role => role.id !== existing?.id && role.name.toLowerCase() === value.toLowerCase()), 'This role name already exists.'),
      description: z.string().trim().min(1, 'Enter a role description.').max(300, 'Use 300 characters or fewer.'),
      paths: z.array(z.string()).refine(value => !active || value.length > 0, 'Allow at least one screen for an active role.'),
    }).safeParse({ name, description, paths });
    if (!result.success) {
      const next: Record<string, string> = {}; result.error.issues.forEach(issue => { next[String(issue.path[0])] = issue.message; });
      setErrors(next); requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()); return;
    }
    const timestamp = new Date().toISOString();
    saveRole({ id: existing?.id ?? `role-${crypto.randomUUID()}`, name: protectedRole ? 'Super Admin' : result.data.name,
      description: result.data.description, active: protectedRole || active,
      screenPaths: navigationItems.filter(item => protectedRole || paths.includes(item.path)).map(item => item.path),
      createdAt: existing?.createdAt ?? timestamp, createdBy: existing?.createdBy ?? actor?.name ?? 'Administrator',
      modifiedAt: existing ? timestamp : undefined, modifiedBy: existing ? actor?.name : undefined,
    });
    onSaved();
  };
  return <FormModal open title={existing ? 'Edit Role' : 'New Role'} onClose={onClose} onSubmit={submit}>
    <div className="role-form-summary">
      <FormField id="role-name" label="Role Name" required autoFocus value={name} readOnly={protectedRole} maxLength={60} error={errors.name} onChange={event => { setName(event.target.value); setErrors(previous => ({ ...previous, name: '' })); }} />
      <FormField id="role-description" label="Role Description" required value={description} maxLength={300} error={errors.description} onChange={event => { setDescription(event.target.value); setErrors(previous => ({ ...previous, description: '' })); }} />
      <FormSwitch label="Status" checked={active} onChange={setActive} disabled={protectedRole} />
    </div>
    <div className="role-permissions" aria-label="Screen permissions">
      <div className="role-screen-list" aria-label="ERP screens">{navigationItems.map(item => {
        const Icon = item.icon;
        return <button key={item.path} type="button" aria-pressed={screen === item.path} onClick={() => setScreen(item.path)}>
          <Icon size={15} /><span>{item.label}</span>{paths.includes(item.path) && <i aria-label="Allowed" />}<ChevronRight size={14} />
        </button>;
      })}</div>
      <div className="role-screen-details">
        <h3>{currentScreen.label}</h3>
        <FormSwitch label="Feature Visibility" checked={paths.includes(screen)} disabled={protectedRole} onChange={enabled => {
          setPaths(previous => enabled ? [...new Set([...previous, screen])] : previous.filter(path => path !== screen));
          setErrors(previous => ({ ...previous, paths: '' }));
        }} />
        <p>{paths.includes(screen) ? `Users with this role can open ${currentScreen.label}.` : `This screen is hidden and cannot be opened by users with this role.`}</p>
        <p>Each user’s selected outlets determine their outlet access.</p>
        {protectedRole && <p>Super Admin retains access to every screen.</p>}
      </div>
    </div>
    {errors.paths && <p className="erp-form-error" role="alert">{errors.paths}</p>}
  </FormModal>;
};
