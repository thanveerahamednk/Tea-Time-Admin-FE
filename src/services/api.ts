import { useQuery } from '@tanstack/react-query';
import { useErpStore } from '../stores/useErpStore';
import { useScopedErpStore } from '../hooks/useScopedErpStore';
import type { Outlet, LiveOrder, MenuItem, InventoryItem, PurchaseOrder } from '../types';

export const useOutletsQuery = () => {
  const { outlets } = useScopedErpStore();
  return useQuery<Outlet[]>({
    queryKey: ['outlets', outlets.map(outlet => outlet.id).join(',')],
    queryFn: async () => {
      // Simulate real-time ERP API network latency
      await new Promise((resolve) => setTimeout(resolve, 80));
      return outlets;
    },
    initialData: outlets,
  });
};

export const useOrdersQuery = () => {
  const { orders, outlets } = useScopedErpStore();
  return useQuery<LiveOrder[]>({
    queryKey: ['liveOrders', outlets.map(outlet => outlet.id).join(',')],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 60));
      return orders;
    },
    initialData: orders,
  });
};

export const useInventoryQuery = () => {
  const inventory = useErpStore((s) => s.inventory);
  return useQuery<InventoryItem[]>({
    queryKey: ['inventory'],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 60));
      return inventory;
    },
    initialData: inventory,
  });
};

export const useMenuItemsQuery = () => {
  const menuItems = useErpStore((s) => s.menuItems);
  return useQuery<MenuItem[]>({
    queryKey: ['menuItems'],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 60));
      return menuItems;
    },
    initialData: menuItems,
  });
};

export const usePurchaseOrdersQuery = () => {
  const purchaseOrders = useErpStore((s) => s.purchaseOrders);
  return useQuery<PurchaseOrder[]>({
    queryKey: ['purchaseOrders'],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 60));
      return purchaseOrders;
    },
    initialData: purchaseOrders,
  });
};
