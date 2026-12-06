export type Role = 
  | 'SUPER_ADMIN' 
  | 'OPERATIONS_DIRECTOR' 
  | 'COMMISSARY_MANAGER' 
  | 'OUTLET_MANAGER' 
  | 'AUDITOR'
  | (string & {});

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
  assignedOutletId?: string; // If OUTLET_MANAGER, specific outlet; undefined if SUPER_ADMIN
  department: string;
  accessibleOutletIds?: string[];
}

export type OutletStatus = 'OPERATIONAL' | 'PEAK_HOURS' | 'MAINTENANCE' | 'OFFLINE';
export type OutletFormat = 'Drive-Thru' | 'High-Street Cafe' | 'Mall Outlet' | 'Express Kiosk';

export interface Outlet {
  id: string;
  code: string;
  name: string;
  region: string;
  city: string;
  format: OutletFormat;
  status: OutletStatus;
  managerName: string;
  phone: string;
  openingHours: string;
  dailyRevenue: number;
  dailyTarget: number;
  ordersCountToday: number;
  activeOrders: number;
  averageBrewTimeMinutes: number;
  stockHealthPercentage: number;
  seatingCapacity: number;
  lat?: number;
  lng?: number;
}

export type OrderStatus = 'RECEIVED' | 'BREWING' | 'READY' | 'DISPATCHED' | 'COMPLETED' | 'CANCELLED';
export type OrderType = 'Dine-In' | 'Drive-Thru' | 'Takeaway' | 'Delivery (Talabat)' | 'Delivery (Noon)';
export type PaymentMethod = 'Cash' | 'Card (Visa/MC)' | 'Apple Pay' | 'Aggregator Settlement';

export interface OrderItem {
  itemId: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  modifiers?: string[]; // e.g. "Less Sugar", "Extra Cardamom", "Ginger Infusion"
}

export interface LiveOrder {
  id: string;
  orderNumber: string;
  outletId: string;
  outletName: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  createdAt: string;
  elapsedSeconds: number;
  tokenNumber: string;
}

export interface MenuItem {
  id: string;
  code: string;
  name: string;
  nameAr: string;
  category: 
    | 'Signature Karak & Teas' 
    | 'Specialty Hot Teas' 
    | 'Iced Brews & Refreshers' 
    | 'Fresh Parottas & Rolls' 
    | 'Club Sandwiches' 
    | 'Pastries & Samosas';
  costPrice: number;
  sellingPrice: number;
  marginPercent: number;
  isAvailable: boolean;
  dailySalesVolume: number;
  allergens: string[];
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: 'Raw Tea Dust & Spices' | 'Dairy & Milk' | 'Bakery & Dough' | 'Packaging & Cups' | 'Syrups & Flavors';
  unit: 'kg' | 'litres' | 'cartons' | 'units';
  centralStock: number;
  reorderLevel: number;
  costPerUnit: number;
  supplier: string;
  status: 'OPTIMAL' | 'LOW_STOCK' | 'CRITICAL';
  shelfLifeDays: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierName: string;
  issueDate: string;
  expectedDelivery: string;
  totalAmount: number;
  itemsCount: number;
  status: 'DRAFT' | 'APPROVED' | 'IN_TRANSIT' | 'RECEIVED' | 'INSPECTED';
  destination: string;
}

export interface OperationalAlert {
  id: string;
  outletId: string;
  outletName: string;
  type: 'STOCK_OUTAGE' | 'PEAK_DELAY' | 'DEVICE_OFFLINE' | 'VARIANCE_FLAG';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
}

export interface Employee {
  id: string;
  empCode: string;
  name: string;
  role: 'Head Tea Master' | 'Store Manager' | 'Shift Supervisor' | 'Barista & Cashier' | 'Commissary Specialist';
  outletId: string;
  outletName: string;
  phone: string;
  shift: 'Morning (06:00 - 15:00)' | 'Evening (15:00 - 00:00)' | 'Night (00:00 - 08:00)' | 'Split Shift';
  status: 'ON_DUTY' | 'OFF_DUTY' | 'ON_LEAVE';
  attendanceToday?: 'PRESENT' | 'ABSENT';
  salaryMonthly?: number;
  joinDate: string;
  email?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  dateOfBirth?: string;
  reportingToId?: string | null;
  nationality?: string;
  identityType?: 'Emirates ID' | 'Passport' | 'National ID';
  identityNumber?: string;
  employmentType?: 'Permanent (Full-Time)' | 'Part-Time' | 'Contract';
  photoUrl?: string;
  createdAt?: string;
  createdBy?: string;
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  assignedScope: string;
  status: 'ACTIVE' | 'SUSPENDED';
  lastLogin: string;
  twoFactorEnabled: boolean;
  employeeId?: string;
  username?: string;
  outletIds?: string[];
  allOutlets?: boolean;
  createdAt?: string;
  createdBy?: string;
}

export interface SystemRole {
  id: string;
  name: string;
  description: string;
  active: boolean;
  screenPaths: string[];
  createdAt: string;
  createdBy: string;
  modifiedAt?: string;
  modifiedBy?: string;
}

export interface Expense {
  id: string;
  voucherNo: string;
  outletId: string;
  outletName: string;
  category: 'Fresh Dairy & Milk' | 'Store Utilities (DEWA)' | 'Packaging Cartons' | 'Tea Boiler Servicing' | 'Store Sanitation & Hygiene';
  amount: number;
  date: string;
  paymentMode: 'Bank Transfer' | 'Petty Cash' | 'Corporate Card';
  status: 'APPROVED' | 'PENDING' | 'RECONCILED' | 'PAID';
  description: string;
}

export interface StoreTerminal {
  id: string;
  outletId: string;
  outletName: string;
  terminalCode: string;
  terminalType: 'Main Cashier POS' | 'Drive-Thru Window POS' | 'Kitchen KDS Display' | 'Self-Order Kiosk';
  status: 'ONLINE' | 'BUSY' | 'STANDBY' | 'OFFLINE';
  lastPing: string;
  todayTransactions: number;
  todayVolume: number;
}

