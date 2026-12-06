import {
  LayoutDashboard, UtensilsCrossed, Sandwich, Package, Store, BadgeCheck,
  UsersRound, ReceiptText, Monitor, ShoppingBag, Truck, ChartNoAxesCombined, Settings2,
} from 'lucide-react';

export const navigationItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Menus', path: '/menus', aliases: ['/menu'], icon: UtensilsCrossed, layout: 'listing' },
  { label: 'Products', path: '/products', icon: Sandwich, layout: 'listing' },
  { label: 'Inventory', path: '/inventory', icon: Package, layout: 'listing' },
  { label: 'Outlets', path: '/outlets', icon: Store, layout: 'listing' },
  { label: 'Employees', path: '/employees', icon: BadgeCheck, layout: 'listing' },
  { label: 'Users', path: '/users', aliases: ['/user'], icon: UsersRound, layout: 'listing' },
  { label: 'Expenses', path: '/expenses', icon: ReceiptText, layout: 'listing' },
  { label: 'Store', path: '/store', icon: Monitor, layout: 'listing' },
  { label: 'Live orders', path: '/orders', icon: ShoppingBag, layout: 'listing' },
  { label: 'Procurement', path: '/procurement', icon: Truck, layout: 'listing' },
  { label: 'Financial reports', path: '/reports', icon: ChartNoAxesCombined, layout: 'listing' },
  { label: 'Settings', path: '/settings', icon: Settings2, hiddenFromSidebar: true, layout: 'form' },
];

export const getCurrentNavigation = (pathname: string) =>
  navigationItems.find((item) => item.path === pathname || item.aliases?.includes(pathname));
