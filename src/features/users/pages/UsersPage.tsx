import { useMemo, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { Plus } from 'lucide-react';
import { CommonTabs } from '../../../components/widgets/CommonTabs';
import { ListingPage } from '../../../components/listing/ListingPage';
import { CommonFilter, type SelectedFilters } from '../../../components/widgets/CommonFilter';
import { DataTable } from '../../../components/tables/DataTable';
import { useDraggableTable, type DataColumn } from '../../../components/tables/useDraggableTable';
import { TableRowActions } from '../../../components/tables/TableRowActions';
import { FormButton } from '../../../components/forms/FormControls';
import { useErpStore } from '../../../stores/useErpStore';
import { useAuthStore } from '../../../stores/useAuthStore';
import { useAccess } from '../../../hooks/useAccess';
import { employeeDateLabel } from '../../employees/components/EmployeeCard';
import { UserForm } from '../components/UserForm';
import { RoleForm } from '../components/RoleForm';
import type { SystemRole, SystemUser } from '../../../types';
import './UsersPage.css';

export const UsersPage = () => {
  const { users, roles, employees, outlets, toggleUserStatus, saveRole } = useErpStore();
  const actor = useAuthStore(state => state.user);
  const { account, role: currentRole } = useAccess();
  const [tab, setTab] = useState<'users' | 'roles'>('users');
  const [userSearch, setUserSearch] = useState('');
  const [roleSearch, setRoleSearch] = useState('');
  const [filters, setFilters] = useState<SelectedFilters>({});
  const [userForm, setUserForm] = useState<SystemUser | 'new' | null>(null);
  const [roleForm, setRoleForm] = useState<SystemRole | 'new' | null>(null);
  const [notice, setNotice] = useState('');
  const userRows = useMemo(() => users.filter(user => !filters.status?.length || filters.status.includes(user.status)), [users, filters]);
  const userColumns = useMemo<DataColumn<SystemUser>[]>(() => {
    const employeeFor = (user: SystemUser) => employees.find(item => item.id === user.employeeId);
    return [
      { id: 'serial', label: 'SL.No', width: 65, minWidth: 60, sortable: false, hideable: false, value: (_, index) => index + 1, render: (_, index) => index + 1 },
      { id: 'username', label: 'User Name', width: 130, value: user => `${user.username ?? user.name} ${employeeFor(user)?.name ?? ''}`, render: user => <span title={employeeFor(user)?.name}>{user.username ?? user.name}</span> },
      { id: 'role', label: 'Role Name', width: 140, value: user => roles.find(role => role.id === user.role)?.name ?? 'Unassigned' },
      { id: 'designation', label: 'Designation', width: 145, value: user => employeeFor(user)?.role ?? '—' },
      { id: 'outlet', label: 'Outlet', width: 165, value: user => employeeFor(user)?.outletName ?? '—' },
      { id: 'outletAccess', label: 'Outlet Access', width: 190, value: user => outlets.filter(outlet => (user.allOutlets || user.outletIds?.includes(outlet.id))).map(outlet => outlet.name).join(', ') || '—' },
      { id: 'createdBy', label: 'Created By', width: 110, value: user => user.createdBy ?? '—' },
      { id: 'createdAt', label: 'Created On', width: 105, value: user => user.createdAt ?? '', render: user => employeeDateLabel(user.createdAt) },
      { id: 'status', label: 'Status', width: 85, value: user => user.status === 'ACTIVE' ? 'Active' : 'Inactive', render: user => <span className={`access-status${user.status === 'ACTIVE' ? ' is-active' : ''}`}>{user.status === 'ACTIVE' ? 'Active' : 'Inactive'}</span> },
      { id: 'actions', label: 'Actions', width: 80, minWidth: 80, sortable: false, value: () => '', render: user => <TableRowActions label={user.username ?? user.name} actions={[
        { label: 'Edit user', onClick: () => setUserForm(user) },
        { label: user.status === 'ACTIVE' ? 'Deactivate user' : 'Activate user', disabled: user.id === account?.id, onClick: () => toggleUserStatus(user.id) },
      ]} /> },
    ];
  }, [employees, roles, outlets, account?.id, toggleUserStatus]);
  const roleColumns = useMemo<DataColumn<SystemRole>[]>(() => [
    { id: 'serial', label: 'SL.No', width: 65, minWidth: 60, sortable: false, hideable: false, value: (_, index) => index + 1, render: (_, index) => index + 1 },
    { id: 'name', label: 'Role Name', width: 190, value: role => role.name, render: role => <>{role.name}{!role.active && <span className="access-inactive-label">Inactive</span>}</> },
    { id: 'description', label: 'Description', width: 270, value: role => role.description },
    { id: 'createdAt', label: 'Created On', width: 125, value: role => role.createdAt, render: role => employeeDateLabel(role.createdAt) },
    { id: 'createdBy', label: 'Created By', width: 130, value: role => role.createdBy },
    { id: 'modifiedAt', label: 'Modified On', width: 125, value: role => role.modifiedAt ?? '', render: role => employeeDateLabel(role.modifiedAt) },
    { id: 'modifiedBy', label: 'Modified By', width: 130, value: role => role.modifiedBy ?? '—' },
    { id: 'actions', label: 'Actions', width: 80, minWidth: 80, sortable: false, value: () => '', render: role => <TableRowActions label={role.name} actions={[
      { label: 'Edit role', onClick: () => setRoleForm(role) },
      { label: role.active ? 'Deactivate role' : 'Activate role', disabled: role.id === 'SUPER_ADMIN' || role.id === currentRole?.id,
        onClick: () => saveRole({ ...role, active: !role.active, modifiedAt: new Date().toISOString(), modifiedBy: actor?.name }) },
    ]} /> },
  ], [saveRole, actor?.name, currentRole?.id]);
  const userTable = useDraggableTable({ data: userRows, columns: userColumns, stateKey: 'users-list', getRowId: user => user.id, search: userSearch });
  const roleTable = useDraggableTable({ data: roles, columns: roleColumns, stateKey: 'roles-list', getRowId: role => role.id, search: roleSearch });
  return <ListingPage className="users-access-page" label="Users and roles">
    <CommonTabs id="user-management" label="User management" tabs={[{ id: 'users', label: 'User List' }, { id: 'roles', label: 'Role List' }]} value={tab} onChange={setTab} />
    <section className="users-access-panel" role="tabpanel" id={`user-management-${tab}-panel`} aria-labelledby={`user-management-${tab}-tab`}>
      {tab === 'users' ? <DataTable model={userTable} label="User list" search={userSearch} onSearchChange={setUserSearch}
        filters={<CommonFilter label="Status" filters={[{ key: 'status', label: 'Status', options: [{ id: 'ACTIVE', title: 'Active' }, { id: 'SUSPENDED', title: 'Inactive' }] }]}
          selectedFilters={filters} onFilterChange={(key, values) => { setFilters(previous => ({ ...previous, [key]: values })); userTable.table.setPageIndex(0); }} onClearAll={() => setFilters({})} />}
        actions={<FormButton icon={<Plus size={15} />} onClick={() => setUserForm('new')}>New User</FormButton>} />
        : <DataTable model={roleTable} label="Role list" search={roleSearch} onSearchChange={setRoleSearch}
          actions={<FormButton icon={<Plus size={15} />} onClick={() => setRoleForm('new')}>New Role</FormButton>} />}
    </section>
    {userForm && <UserForm existing={userForm === 'new' ? undefined : userForm} onClose={() => setUserForm(null)} onSaved={() => {
      setUserForm(null); setUserSearch(''); setFilters({}); userTable.table.setPageIndex(0); setNotice('User saved successfully.');
    }} />}
    {roleForm && <RoleForm existing={roleForm === 'new' ? undefined : roleForm} onClose={() => setRoleForm(null)} onSaved={() => {
      setRoleForm(null); setRoleSearch(''); setNotice('Role saved successfully.');
    }} />}
    <Snackbar open={Boolean(notice)} autoHideDuration={4000} onClose={() => setNotice('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
      <Alert severity="success" variant="filled" onClose={() => setNotice('')}>{notice}</Alert>
    </Snackbar>
  </ListingPage>;
};
