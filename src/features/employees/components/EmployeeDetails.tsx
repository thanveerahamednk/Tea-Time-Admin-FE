import { Avatar } from '@mui/material';
import { FormModal } from '../../../components/forms/FormModal';
import { dutyLabels, employeeDateLabel, employeeInitials } from './EmployeeCard';
import type { Employee } from '../../../types';
import { getEmployeePhoto } from '../employeePhotos';

interface EmployeeDetailsProps { employee: Employee; employees: Employee[]; onClose: () => void }

export const EmployeeDetails = ({ employee, employees, onClose }: EmployeeDetailsProps) => {
  const manager = employees.find(person => person.id === employee.reportingToId);
  const details = [
    ['Employee ID', employee.empCode], ['Employee Name', employee.name], ['Personal Email ID', employee.email],
    ['Mobile Number', employee.phone], ['Outlet', employee.outletName], ['Gender', employee.gender],
    ['Date of Birth', employeeDateLabel(employee.dateOfBirth)], ['Designation', employee.role],
    ['Reporting To', manager ? `${manager.empCode} · ${manager.name}` : employee.reportingToId === null ? 'No reporting manager' : undefined],
    ['Nationality', employee.nationality], ['Identity Type', employee.identityType], ['Identity No', employee.identityNumber],
    ['Associated Date', employeeDateLabel(employee.joinDate)], ['Employment Type', employee.employmentType],
    ['Shift', employee.shift], ['Duty Status', dutyLabels[employee.status]],
    ['Monthly Salary', employee.salaryMonthly === undefined ? undefined : `AED ${employee.salaryMonthly.toLocaleString('en-US')}`],
    ['Created', employeeDateLabel(employee.createdAt)], ['Created by', employee.createdBy],
  ];
  return <FormModal open title="Employee Details" onClose={onClose} readOnly>
    <div className="employee-details-person"><Avatar src={getEmployeePhoto(employee)} alt={employee.name}>{employeeInitials(employee.name)}</Avatar>
      <div><h3>{employee.name}</h3><p>{employee.role}</p></div>
    </div>
    <dl className="employee-details-grid">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value ?? 'Not provided'}</dd></div>)}</dl>
  </FormModal>;
};
