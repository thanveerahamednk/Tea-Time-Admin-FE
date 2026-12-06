import { navigationItems } from '../features/layout/navigation';
import type { SystemRole } from '../types';

const seedRole = (id: string, name: string, description: string, screenPaths: string[]): SystemRole => ({
  id, name, description, screenPaths, active: true, createdAt: '2026-06-05T09:00:00Z', createdBy: 'Administrator',
});

export const INITIAL_ROLES: SystemRole[] = [
  seedRole('SUPER_ADMIN', 'Super Admin', 'All restaurant operations and access administration.', navigationItems.map(item => item.path)),
  seedRole('OPERATIONS_DIRECTOR', 'Operations Director', 'Network operations, staff, purchasing, and performance.', ['/dashboard', '/menus', '/products', '/inventory', '/outlets', '/employees', '/expenses', '/store', '/orders', '/procurement', '/reports']),
  seedRole('OUTLET_MANAGER', 'Outlet Manager', 'Day-to-day operations for assigned outlets.', ['/dashboard', '/menus', '/products', '/inventory', '/outlets', '/employees', '/expenses', '/store', '/orders', '/reports']),
  seedRole('COMMISSARY_MANAGER', 'Commissary Manager', 'Central kitchen, stock, products, and purchasing.', ['/dashboard', '/products', '/inventory', '/procurement']),
  seedRole('SHIFT_SUPERVISOR', 'Shift Supervisor', 'Shift staff, menu availability, and order operations.', ['/dashboard', '/menus', '/employees', '/store', '/orders']),
  seedRole('CASHIER', 'Cashier', 'Menus, live orders, and point-of-sale terminals.', ['/dashboard', '/menus', '/orders', '/store']),
  seedRole('INVENTORY_CONTROLLER', 'Inventory Controller', 'Stock levels, products, and purchasing.', ['/dashboard', '/products', '/inventory', '/procurement']),
  seedRole('ACCOUNTANT', 'Accountant', 'Outlet expenses and financial reporting.', ['/dashboard', '/expenses', '/reports']),
  seedRole('AUDITOR', 'Auditor', 'Operational, stock, and financial review.', ['/dashboard', '/inventory', '/outlets', '/expenses', '/reports']),
];
