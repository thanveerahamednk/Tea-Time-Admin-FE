import { useMemo } from 'react';
import { useErpStore } from '../../../stores/useErpStore';
import { RecordListing, type ListingFilter } from '../../../components/listing/RecordListing';
import type { DataColumn } from '../../../components/tables/useDraggableTable';
import { FormSwitch } from '../../../components/forms/FormSwitch';
import type { MenuItem } from '../../../types';

const filters: ListingFilter<MenuItem>[] = [{ key: 'category', label: 'Category', value: item => item.category }];

export const MenuManagementPage = () => {
  const { menuItems, toggleMenuItemAvailability } = useErpStore();
  const columns = useMemo<DataColumn<MenuItem>[]>(() => [
    { id: 'code', label: 'Product Code', width: 125, value: item => item.code },
    { id: 'name', label: 'Product Name', width: 240, value: item => item.name },
    { id: 'nameAr', label: 'Arabic Name', width: 190, value: item => item.nameAr, render: item => <span dir="auto">{item.nameAr}</span> },
    { id: 'category', label: 'Category', width: 190, value: item => item.category },
    { id: 'costPrice', label: 'BOM Cost (AED)', width: 135, value: item => item.costPrice, render: item => item.costPrice.toFixed(2) },
    { id: 'sellingPrice', label: 'Selling Price (AED)', width: 145, value: item => item.sellingPrice, render: item => item.sellingPrice.toFixed(2) },
    { id: 'marginPercent', label: 'Gross Margin', width: 125, value: item => item.marginPercent, render: item => `${item.marginPercent}%` },
    { id: 'dailySalesVolume', label: 'Daily Volume', width: 125, value: item => item.dailySalesVolume },
    { id: 'available', label: 'POS Available', width: 125, pin: 'right', value: item => item.isAvailable ? 'Active' : 'Inactive', render: item => <FormSwitch compact label={`${item.code} availability`} checked={item.isAvailable} onChange={() => toggleMenuItemAvailability(item.id)} /> },
  ], [toggleMenuItemAvailability]);
  return <RecordListing label="Products" stateKey="products-list" data={menuItems} columns={columns} filterDefinitions={filters} />;
};
