import { Avatar } from '@mui/material';
import { Badge, BriefcaseBusiness, Clock3, Phone, Store } from 'lucide-react';
import { FormButton } from '../../../components/forms/FormControls';
import type { Employee } from '../../../types';
import { getEmployeePhoto } from '../employeePhotos';

export const dutyLabels: Record<Employee['status'], string> = { ON_DUTY: 'On duty', OFF_DUTY: 'Off duty', ON_LEAVE: 'On leave' };
export const employeeDateLabel = (value?: string) => value
  ? new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value.length === 10 ? `${value}T12:00:00` : value)) : '—';
export const employeeInitials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();

interface EmployeeCardProps { employee: Employee; onView: () => void }

export const EmployeeCard = ({ employee, onView }: EmployeeCardProps) => (
  <article className="employee-card" aria-label={employee.name}>
    <span className={`employee-status is-${employee.status.toLowerCase()}`}>{dutyLabels[employee.status]}</span>
    <div className="employee-card-person">
      <Avatar src={getEmployeePhoto(employee)} alt={employee.name} className="employee-avatar">{employeeInitials(employee.name)}</Avatar>
      <div><h2 title={employee.name}>{employee.name}</h2><p title={employee.role}>{employee.role}</p></div>
    </div>
    <div className="employee-card-facts">
      <span className="employee-card-code"><Badge size={13} aria-hidden="true" />{employee.empCode}</span>
      <span title={employee.employmentType ?? 'Employment type not provided'}><BriefcaseBusiness size={13} aria-hidden="true" />{employee.employmentType ?? 'Not specified'}</span>
      <span title={employee.outletName}><Store size={13} aria-hidden="true" />{employee.outletName}</span>
      <span title={employee.shift}><Clock3 size={13} aria-hidden="true" />{employee.shift}</span>
      <a href={`tel:${employee.phone.replace(/[^+\d]/g, '')}`}><Phone size={13} aria-hidden="true" />{employee.phone}</a>
    </div>
    <div className="employee-card-meta">
      <p>Joined <span>{employeeDateLabel(employee.joinDate)}</span></p>
      <p>Created <span>{employeeDateLabel(employee.createdAt)}</span></p>
      <div><p title={employee.createdBy}>Created by <span>{employee.createdBy ?? '—'}</span></p>
        <FormButton variant="quiet" onClick={onView} aria-label={`View details for ${employee.name}`}>View details</FormButton>
      </div>
    </div>
  </article>
);
