import { create } from 'zustand';
import type {
  Outlet,
  LiveOrder,
  MenuItem,
  InventoryItem,
  PurchaseOrder,
  OperationalAlert,
  Employee,
  SystemUser,
  SystemRole,
  Expense,
  StoreTerminal,
} from '../types';
import {
  INITIAL_OUTLETS,
  INITIAL_MENU_ITEMS,
  INITIAL_INVENTORY,
  INITIAL_ORDERS,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_ALERTS,
  INITIAL_EMPLOYEES,
  INITIAL_USERS,
  INITIAL_EXPENSES,
  INITIAL_STORE_TERMINALS,
} from '../services/mockData';
import { INITIAL_ROLES } from '../services/roleData';

export type TimeRange = 'TODAY' | 'YESTERDAY' | 'THIS_WEEK' | 'THIS_MONTH';

interface ErpState {
  // Global filter state
  selectedOutletId: string; // 'ALL' or specific outlet id like 'out-01'
  timeRange: TimeRange;
  sidebarOpen: boolean;
  searchGlobalQuery: string;

  // Domain data
  outlets: Outlet[];
  orders: LiveOrder[];
  menuItems: MenuItem[];
  inventory: InventoryItem[];
  purchaseOrders: PurchaseOrder[];
  alerts: OperationalAlert[];
  employees: Employee[];
  users: SystemUser[];
  roles: SystemRole[];
  expenses: Expense[];
  storeTerminals: StoreTerminal[];

  // Actions
  setSelectedOutletId: (outletId: string) => void;
  setTimeRange: (range: TimeRange) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setSearchGlobalQuery: (query: string) => void;

  // Outlets actions
  addOutlet: (outlet: Outlet) => void;
  deleteOutlet: (outletId: string) => void;

  // Live order actions
  updateOrderStatus: (orderId: string, status: LiveOrder['status']) => void;
  addNewOrder: (order: LiveOrder) => void;

  // Inventory actions
  updateInventoryStock: (itemId: string, newStock: number) => void;
  createPurchaseOrder: (po: Omit<PurchaseOrder, 'id'>) => void;

  // Menu actions
  toggleMenuItemAvailability: (itemId: string) => void;

  // Alerts
  markAlertAsRead: (alertId: string) => void;
  dismissAlert: (alertId: string) => void;

  // Employees, expenses, store actions
  addEmployee: (employee: Employee) => void;
  saveUser: (user: SystemUser) => void;
  saveRole: (role: SystemRole) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  toggleUserStatus: (userId: string) => void;
}

export const useErpStore = create<ErpState>((set) => ({
  selectedOutletId: 'ALL',
  timeRange: 'TODAY',
  sidebarOpen: false,
  searchGlobalQuery: '',

  outlets: INITIAL_OUTLETS,
  orders: INITIAL_ORDERS,
  menuItems: INITIAL_MENU_ITEMS,
  inventory: INITIAL_INVENTORY,
  purchaseOrders: INITIAL_PURCHASE_ORDERS,
  alerts: INITIAL_ALERTS,
  employees: INITIAL_EMPLOYEES,
  users: INITIAL_USERS,
  roles: INITIAL_ROLES,
  expenses: INITIAL_EXPENSES,
  storeTerminals: INITIAL_STORE_TERMINALS,

  setSelectedOutletId: (outletId: string) => set({ selectedOutletId: outletId }),
  setTimeRange: (timeRange: TimeRange) => set({ timeRange }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (sidebarOpen: boolean) => set({ sidebarOpen }),
  setSearchGlobalQuery: (searchGlobalQuery: string) => set({ searchGlobalQuery }),

  addOutlet: (outlet) => {
    set((state) => ({
      outlets: [outlet, ...state.outlets],
    }));
  },

  deleteOutlet: (outletId) => {
    set((state) => ({
      outlets: state.outlets.filter((o) => o.id !== outletId),
      selectedOutletId: state.selectedOutletId === outletId ? 'ALL' : state.selectedOutletId,
    }));
  },

  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map((ord) =>
        ord.id === orderId ? { ...ord, status } : ord
      ),
    }));
  },

  addNewOrder: (order) => {
    set((state) => ({
      orders: [order, ...state.orders],
    }));
  },

  updateInventoryStock: (itemId, newStock) => {
    set((state) => ({
      inventory: state.inventory.map((inv) =>
        inv.id === itemId
          ? {
              ...inv,
              centralStock: newStock,
              status:
                newStock <= inv.reorderLevel * 0.5
                  ? 'CRITICAL'
                  : newStock <= inv.reorderLevel
                  ? 'LOW_STOCK'
                  : 'OPTIMAL',
            }
          : inv
      ),
    }));
  },

  createPurchaseOrder: (newPo) => {
    const id = `po-${Date.now()}`;
    set((state) => ({
      purchaseOrders: [{ ...newPo, id }, ...state.purchaseOrders],
    }));
  },

  toggleMenuItemAvailability: (itemId) => {
    set((state) => ({
      menuItems: state.menuItems.map((item) =>
        item.id === itemId ? { ...item, isAvailable: !item.isAvailable } : item
      ),
    }));
  },

  markAlertAsRead: (alertId) => {
    set((state) => ({
      alerts: state.alerts.map((alt) =>
        alt.id === alertId ? { ...alt, isRead: true } : alt
      ),
    }));
  },

  dismissAlert: (alertId) => {
    set((state) => ({
      alerts: state.alerts.filter((alt) => alt.id !== alertId),
    }));
  },

  addEmployee: (employee) => set(state => ({ employees: [employee, ...state.employees] })),
  saveUser: (user) => set(state => ({ users: state.users.some(item => item.id === user.id)
    ? state.users.map(item => item.id === user.id ? user : item) : [user, ...state.users] })),
  saveRole: (role) => set(state => ({ roles: state.roles.some(item => item.id === role.id)
    ? state.roles.map(item => item.id === role.id ? role : item) : [...state.roles, role] })),

  addExpense: (exp) => {
    const id = `exp-${Date.now()}`;
    set((state) => ({
      expenses: [{ ...exp, id }, ...state.expenses],
    }));
  },

  toggleUserStatus: (userId) => {
    set((state) => ({
      users: state.users.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' }
          : u
      ),
    }));
  },
}));
