import { create } from 'zustand';
import type { User, Role } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
}

export const DEMO_ADMIN_USER: User = {
  id: 'usr-admin-01',
  name: 'Thanveer Ahmed',
  email: 'admin@teatimegroup.com',
  role: 'SUPER_ADMIN',
  department: 'Executive Operations & ERP Control',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
};

export const DEMO_OPERATIONS_USER: User = {
  id: 'usr-ops-02',
  name: 'Sara Al Mansoori',
  email: 'operations@teatimegroup.com',
  role: 'OPERATIONS_DIRECTOR',
  department: 'Regional Outlet Performance',
};

export const DEMO_OUTLET_MANAGER: User = {
  id: 'usr-mgr-03',
  name: 'Rashid Al Nuaimi',
  email: 'dxb01.mgr@teatimegroup.com',
  role: 'OUTLET_MANAGER',
  department: 'Dubai Mall Outlet Branch',
  assignedOutletId: 'out-01',
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null, // Starts logged out so the user sees the polished login page first, or can 1-click login!
  isAuthenticated: false,
  login: (user: User) => {
    localStorage.setItem('teatime_erp_auth', JSON.stringify(user));
    set({ user, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('teatime_erp_auth');
    set({ user: null, isAuthenticated: false });
  },
  switchRole: (role: Role) => {
    set((state) => {
      if (!state.user) return state;
      const updatedUser: User = { ...state.user, role };
      localStorage.setItem('teatime_erp_auth', JSON.stringify(updatedUser));
      return { user: updatedUser };
    });
  },
}));
