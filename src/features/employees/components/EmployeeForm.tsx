import React, { useState } from 'react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import { useAuthStore } from '../../../stores/useAuthStore';
import { FormField, FormSelect, FormDateField } from '../../../components/forms/FormControls';
import { FormModal } from '../../../components/forms/FormModal';
import { FormPhotoUpload } from '../../../components/forms/FormPhotoUpload';
import { toLocalDateKey } from '../../../components/widgets/CommonDatePicker';
import { createEmployeeSchema, employeeRoles, employeeShifts, employmentTypes, genders, identityTypes, type EmployeeFormValues } from '../employeeFormSchema';
import type { Employee } from '../../../types';

const options = (values: readonly string[]) => values.map(value => ({ value, label: value }));

interface EmployeeFormProps { initialOutletId: string; onClose: () => void; onSaved: (employee: Employee) => void }

export const EmployeeForm = ({ initialOutletId, onClose, onSaved }: EmployeeFormProps) => {
  const { employees, outlets, addEmployee } = useScopedErpStore();
  const user = useAuthStore(state => state.user);
  const today = toLocalDateKey(new Date());
  const [values, setValues] = useState<EmployeeFormValues>({
    empCode: '', name: '', email: '', phone: '', outletId: initialOutletId === 'ALL' ? '' : initialOutletId,
    gender: '', dateOfBirth: '', role: '', reportingToId: '', nationality: '', identityType: '', identityNumber: '',
    joinDate: today, employmentType: '', shift: '', status: 'OFF_DUTY', salaryMonthly: '', photoUrl: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photoLoading, setPhotoLoading] = useState(false);
  const change = (field: keyof EmployeeFormValues, value: string) => {
    setValues(previous => ({ ...previous, [field]: value }));
    setErrors(previous => ({ ...previous, [field]: '' }));
  };
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (photoLoading) return;
    const form = event.currentTarget;
    const result = createEmployeeSchema(new Set(outlets.map(outlet => outlet.id)),
      new Set(employees.map(employee => employee.empCode.toLocaleLowerCase())), new Set(employees.map(employee => employee.id)), today).safeParse(values);
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      result.error.issues.forEach(issue => { const key = String(issue.path[0]); if (!nextErrors[key]) nextErrors[key] = issue.message; });
      setErrors(nextErrors);
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    const data = result.data;
    const outlet = outlets.find(item => item.id === data.outletId)!;
    const employee: Employee = {
      ...data, id: crypto.randomUUID(), outletName: outlet.name,
      employmentType: data.employmentType || undefined,
      reportingToId: data.reportingToId === 'NONE' ? null : data.reportingToId,
      salaryMonthly: data.salaryMonthly ? Number(data.salaryMonthly) : undefined,
      photoUrl: data.photoUrl || undefined, createdAt: new Date().toISOString(), createdBy: user?.name,
    };
    addEmployee(employee);
    onSaved(employee);
  };
  return <FormModal open title="Employee Info" onClose={onClose} onSubmit={submit} submitDisabled={photoLoading}>
    <div className="erp-form-stack">
      <FormField id="employee-code" name="empCode" label="Employee ID" required autoFocus maxLength={30}
        value={values.empCode} error={errors.empCode} onChange={event => change('empCode', event.target.value)} />
      <FormField id="employee-name" name="name" label="Employee Name" required autoComplete="name" maxLength={100}
        value={values.name} error={errors.name} onChange={event => change('name', event.target.value)} />
      <FormField id="employee-email" name="email" label="Personal Email ID" required type="email" autoComplete="email" maxLength={254}
        value={values.email} error={errors.email} onChange={event => change('email', event.target.value)} />
      <FormField id="employee-phone" name="phone" label="Mobile Number" required type="tel" autoComplete="tel" maxLength={25}
        value={values.phone} error={errors.phone} onChange={event => change('phone', event.target.value)} />
      <FormSelect id="employee-outlet" name="outletId" label="Outlet" required placeholder="Select outlet" value={values.outletId} error={errors.outletId}
        options={outlets.map(outlet => ({ value: outlet.id, label: outlet.name }))} onChange={event => change('outletId', event.target.value)} />
      <FormSelect id="employee-gender" name="gender" label="Gender" required value={values.gender} error={errors.gender}
        options={options(genders)} onChange={event => change('gender', event.target.value)} />
      <FormDateField id="employee-birth-date" label="Date of Birth" required value={values.dateOfBirth} maxDate={today}
        error={errors.dateOfBirth} onChange={value => change('dateOfBirth', value)} />
      <FormSelect id="employee-role" name="role" label="Designation" required placeholder="Select designation" value={values.role} error={errors.role}
        options={options(employeeRoles)} onChange={event => change('role', event.target.value)} />
      <FormSelect id="employee-reporting" name="reportingToId" label="Reporting To" required value={values.reportingToId} error={errors.reportingToId}
        options={[{ value: 'NONE', label: 'No reporting manager' }, ...employees.map(employee => ({ value: employee.id, label: `${employee.empCode} · ${employee.name}` }))]}
        onChange={event => change('reportingToId', event.target.value)} />
      <FormField id="employee-nationality" name="nationality" label="Nationality" required maxLength={60}
        value={values.nationality} error={errors.nationality} onChange={event => change('nationality', event.target.value)} />
      <FormSelect id="employee-identity-type" name="identityType" label="Identity Type" required value={values.identityType} error={errors.identityType}
        options={options(identityTypes)} onChange={event => change('identityType', event.target.value)} />
      <FormField id="employee-identity-number" name="identityNumber" label="Identity No" required maxLength={60}
        value={values.identityNumber} error={errors.identityNumber} onChange={event => change('identityNumber', event.target.value)} />
      <FormPhotoUpload value={values.photoUrl} onChange={value => change('photoUrl', value)} onBusyChange={setPhotoLoading} />
      <FormDateField id="employee-associated-date" label="Associated Date" required value={values.joinDate} maxDate={today}
        error={errors.joinDate} onChange={value => change('joinDate', value)} />
      <FormSelect id="employee-employment-type" name="employmentType" label="Employment Type" value={values.employmentType}
        options={options(employmentTypes)} onChange={event => change('employmentType', event.target.value)} />
      <FormSelect id="employee-shift" name="shift" label="Shift" required value={values.shift} error={errors.shift}
        options={options(employeeShifts)} onChange={event => change('shift', event.target.value)} />
      <FormSelect id="employee-status" name="status" label="Duty Status" value={values.status}
        options={[{ value: 'ON_DUTY', label: 'On duty' }, { value: 'OFF_DUTY', label: 'Off duty' }, { value: 'ON_LEAVE', label: 'On leave' }]}
        onChange={event => change('status', event.target.value)} />
      <FormField id="employee-salary" name="salaryMonthly" label="Monthly Salary (AED)" inputMode="decimal"
        value={values.salaryMonthly} error={errors.salaryMonthly} onChange={event => change('salaryMonthly', event.target.value)} />
    </div>
  </FormModal>;
};
