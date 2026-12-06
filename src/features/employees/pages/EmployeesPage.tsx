import React, { useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { BadgeCheck, Plus, Store, Users } from 'lucide-react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import { CommonFilter, type FilterConfig, type SelectedFilters } from '../../../components/widgets/CommonFilter';
import { FormButton } from '../../../components/forms/FormControls';
import { ListingPage } from '../../../components/listing/ListingPage';
import { ListingToolbar } from '../../../components/listing/ListingToolbar';
import { EmployeeCard, dutyLabels } from '../components/EmployeeCard';
import { EmployeeDetails } from '../components/EmployeeDetails';
import { EmployeeForm } from '../components/EmployeeForm';
import { employeeRoles } from '../employeeFormSchema';
import type { Employee } from '../../../types';
import './EmployeesPage.css';

export const EmployeesPage: React.FC = () => {
  const { employees, outlets, selectedOutletId, setSelectedOutletId } = useScopedErpStore();
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<SelectedFilters>(() => ({ outlets: selectedOutletId === 'ALL' ? [] : [selectedOutletId] }));
  const [creating, setCreating] = useState(false);
  const [viewing, setViewing] = useState<Employee | null>(null);
  const [notice, setNotice] = useState('');
  const filterGroups: FilterConfig[] = [
    { key: 'outlets', label: 'Outlets', icon: <Store size={15} />, options: outlets.map(outlet => ({ id: outlet.id, title: outlet.name })) },
    { key: 'roles', label: 'Designation', icon: <BadgeCheck size={15} />, options: employeeRoles.map(role => ({ id: role, title: role })) },
    { key: 'status', label: 'Duty status', icon: <Users size={15} />, options: Object.entries(dutyLabels).map(([id, title]) => ({ id, title })) },
  ];
  const matches = (key: string, value: string) => !filters[key]?.length || filters[key].includes(value);
  const query = search.trim().toLocaleLowerCase();
  const filtered = employees.filter(employee => matches('outlets', employee.outletId) && matches('roles', employee.role) && matches('status', employee.status)
    && `${employee.name} ${employee.empCode} ${employee.outletName} ${employee.role} ${employee.phone} ${employee.email ?? ''}`.toLocaleLowerCase().includes(query));
  const clearFilters = () => { setSearch(''); setFilters({}); setSelectedOutletId('ALL'); };
  const saved = (employee: Employee) => {
    setCreating(false);
    clearFilters();
    setNotice(`${employee.name} added successfully.`);
  };

  return <ListingPage className="employees-page" label="Employees">
    <ListingToolbar className="employees-toolbar" search={search} onSearchChange={setSearch} searchLabel="Search employees"
      filters={<CommonFilter filters={filterGroups} selectedFilters={filters} onFilterChange={(key, ids) => {
        setFilters(previous => ({ ...previous, [key]: ids }));
        if (key === 'outlets') setSelectedOutletId(ids.length === 1 ? String(ids[0]) : 'ALL');
      }} onClearAll={() => { setFilters({}); setSelectedOutletId('ALL'); }} />}
      actions={<FormButton icon={<Plus size={15} />} onClick={() => setCreating(true)} className="employees-create">New Employee</FormButton>} />
    <div className="employees-content" role="region" aria-label="Employee list" tabIndex={0}>
      <div className="employees-grid">
        {filtered.map(employee => <EmployeeCard key={employee.id} employee={employee} onView={() => setViewing(employee)} />)}
      </div>
      {!filtered.length && <div className="employees-empty"><Users size={29} /><h2>No employees found</h2><p>Try a different search or clear your filters.</p>
        <FormButton variant="secondary" onClick={clearFilters}>Clear filters</FormButton>
      </div>}
    </div>
    {creating && <EmployeeForm initialOutletId={selectedOutletId} onClose={() => setCreating(false)} onSaved={saved} />}
    {viewing && <EmployeeDetails employee={viewing} employees={employees} onClose={() => setViewing(null)} />}
    <Snackbar open={Boolean(notice)} autoHideDuration={4500} onClose={() => setNotice('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
      <Alert severity="success" variant="filled" onClose={() => setNotice('')}>{notice}</Alert>
    </Snackbar>
  </ListingPage>;
};
