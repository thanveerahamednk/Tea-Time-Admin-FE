import { useMemo } from 'react';
import { useErpStore } from '../stores/useErpStore';
import { useAccess } from './useAccess';

/** Use in outlet-scoped screens so “All outlets” means all permitted outlets. */
export const useScopedErpStore = () => {
  const state = useErpStore();
  const { allowedOutletIds } = useAccess();
  return useMemo(() => ({ ...state,
    outlets: state.outlets.filter(item => allowedOutletIds.has(item.id)),
    employees: state.employees.filter(item => allowedOutletIds.has(item.outletId)),
    orders: state.orders.filter(item => allowedOutletIds.has(item.outletId)),
    expenses: state.expenses.filter(item => allowedOutletIds.has(item.outletId)),
    storeTerminals: state.storeTerminals.filter(item => allowedOutletIds.has(item.outletId)),
    alerts: state.alerts.filter(item => allowedOutletIds.has(item.outletId)),
    selectedOutletId: state.selectedOutletId === 'ALL' || allowedOutletIds.has(state.selectedOutletId) ? state.selectedOutletId : 'ALL',
    setSelectedOutletId: (id: string) => { if (id === 'ALL' || allowedOutletIds.has(id)) state.setSelectedOutletId(id); },
  }), [state, allowedOutletIds]);
};
