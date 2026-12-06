import { z } from 'zod';

export const employeeRoles = ['Head Tea Master', 'Store Manager', 'Shift Supervisor', 'Barista & Cashier', 'Commissary Specialist'] as const;
export const employeeShifts = ['Morning (06:00 - 15:00)', 'Evening (15:00 - 00:00)', 'Night (00:00 - 08:00)', 'Split Shift'] as const;
export const employmentTypes = ['Permanent (Full-Time)', 'Part-Time', 'Contract'] as const;
export const genders = ['Male', 'Female', 'Other', 'Prefer not to say'] as const;
export const identityTypes = ['Emirates ID', 'Passport', 'National ID'] as const;

const requiredText = (label: string, max = 100) => z.string().trim().min(1, `Enter ${label.toLowerCase()}.`).max(max, `Use ${max} characters or fewer.`);
const date = (label: string) => z.string().min(1, `Select ${label.toLowerCase()}.`).refine(value => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}, 'Select a valid date.');

export const createEmployeeSchema = (outletIds: Set<string>, codes: Set<string>, employeeIds: Set<string>, today: string) => z.object({
  empCode: requiredText('Employee ID', 30).refine(code => !codes.has(code.toLocaleLowerCase()), 'This employee ID already exists.'),
  name: requiredText('Employee name'),
  email: requiredText('Personal email', 254).email('Enter a valid email address.'),
  phone: requiredText('Mobile number', 25).regex(/^\+?[\d\s()-]+$/, 'Enter a valid mobile number.')
    .refine(value => { const length = value.replace(/\D/g, '').length; return length >= 7 && length <= 15; }, 'Use 7 to 15 digits.'),
  outletId: z.string().refine(id => outletIds.has(id), 'Select an outlet.'),
  gender: z.enum(genders, { error: 'Select gender.' }),
  dateOfBirth: date('Date of birth').refine(value => value < today, 'Date of birth must be before today.'),
  role: z.enum(employeeRoles, { error: 'Select a designation.' }),
  reportingToId: z.string().refine(id => id === 'NONE' || employeeIds.has(id), 'Select a reporting manager.'),
  nationality: requiredText('Nationality', 60),
  identityType: z.enum(identityTypes, { error: 'Select an identity type.' }),
  identityNumber: requiredText('Identity number', 60),
  joinDate: date('Associated date').refine(value => value <= today, 'Associated date cannot be in the future.'),
  employmentType: z.union([z.enum(employmentTypes), z.literal('')]),
  shift: z.enum(employeeShifts, { error: 'Select a shift.' }),
  status: z.enum(['ON_DUTY', 'OFF_DUTY', 'ON_LEAVE']),
  salaryMonthly: z.string().trim().refine(value => value === '' || (/^\d+(\.\d{1,2})?$/.test(value) && Number(value) > 0), 'Enter a positive amount, with up to two decimal places.'),
  photoUrl: z.string(),
}).refine(data => data.dateOfBirth < data.joinDate, { message: 'Associated date must be after date of birth.', path: ['joinDate'] });

// Empty strings are intentional while required selects have no selection.
export interface EmployeeFormValues {
  empCode: string; name: string; email: string; phone: string; outletId: string;
  gender: string; dateOfBirth: string; role: string; reportingToId: string;
  nationality: string; identityType: string; identityNumber: string; joinDate: string;
  employmentType: string; shift: string; status: string; salaryMonthly: string; photoUrl: string;
}
