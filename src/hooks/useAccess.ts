import { useMemo } from 'react';
import { useAuthStore } from '../stores/useAuthStore';
import { useErpStore } from '../stores/useErpStore';
import { getCurrentNavigation } from '../features/layout/navigation';

/** Frontend navigation and data scope. A backend must enforce the same permissions. */
export const useAccess = () => {
  const user = useAuthStore(state => state.user);
  const users = useErpStore(state => state.users);
  const roles = useErpStore(state => state.roles);
  const outlets = useErpStore(state => state.outlets);
  return useMemo(() => {
    const account = user ? users.find(item => item.id === user.id || item.email.toLowerCase() === user.email.toLowerCase()) : undefined;
    const role = roles.find(item => item.id === (account?.role ?? user?.role));
    const active = Boolean(user && role?.active && (!account || account.status === 'ACTIVE'));
    const screenPaths = active ? role!.screenPaths : [];
    const outletIds = active ? account?.allOutlets ? outlets.map(outlet => outlet.id) : account?.outletIds ?? user?.accessibleOutletIds
      ?? (user?.assignedOutletId ? [user.assignedOutletId] : user?.role === 'SUPER_ADMIN' ? outlets.map(outlet => outlet.id) : []) : [];
    const allowedOutletIds = new Set(outletIds);
    return { account, role, screenPaths, allowedOutletIds, active,
      canAccess: (path: string) => screenPaths.includes(getCurrentNavigation(path.replace(/\/+$/, ''))?.path ?? path),
      homePath: screenPaths[0] ?? null,
    };
  }, [user, users, roles, outlets]);
};
