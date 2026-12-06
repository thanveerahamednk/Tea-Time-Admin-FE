import { useMemo, useState } from 'react';
import { Plus, ReceiptText } from 'lucide-react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import type { LiveOrder, OrderStatus } from '../../../types';
import { ListingPage } from '../../../components/listing/ListingPage';
import { ListingToolbar } from '../../../components/listing/ListingToolbar';
import { ListingCard } from '../../../components/listing/ListingCard';
import { useListingFilters, type ListingFilter } from '../../../components/listing/RecordListing';
import { CommonTabs } from '../../../components/widgets/CommonTabs';
import { FormModal } from '../../../components/forms/FormModal';
import { FormButton, FormSelect } from '../../../components/forms/FormControls';

const filterDefinitions: ListingFilter<LiveOrder>[] = [
  { key: 'outlet', label: 'Outlet', value: item => item.outletName },
  { key: 'channel', label: 'Order Channel', value: item => item.orderType },
];
const channels: LiveOrder['orderType'][] = ['Drive-Thru', 'Dine-In', 'Takeaway', 'Delivery (Talabat)'];
export const LiveOrdersPage = () => {
  const { orders, outlets, selectedOutletId, addNewOrder, updateOrderStatus } = useScopedErpStore();
  const [status, setStatus] = useState<'ALL' | OrderStatus>('ALL');
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [outletId, setOutletId] = useState(outlets[0]?.id ?? '');
  const [channel, setChannel] = useState<LiveOrder['orderType']>('Drive-Thru');
  const initialOutlet = outlets.find(item => item.id === selectedOutletId);
  const listing = useListingFilters(orders, filterDefinitions, initialOutlet ? { outlet: [initialOutlet.name] } : {});
  const filtered = useMemo(() => listing.data.filter(item => (status === 'ALL' || item.status === status)
    && `${item.orderNumber} ${item.tokenNumber} ${item.outletName} ${item.orderType} ${item.items.map(line => line.itemName).join(' ')}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())), [listing.data, status, search]);
  const tabs = [
    { id: 'ALL' as const, label: `All (${listing.data.length})` },
    ...(['BREWING', 'READY', 'DISPATCHED', 'COMPLETED'] as const).map(value => ({ id: value, label: `${value === 'READY' ? 'Ready for Pickup' : value[0] + value.slice(1).toLowerCase()} (${listing.data.filter(item => item.status === value).length})` })),
  ];
  return <ListingPage label="Live Orders">
    <CommonTabs id="order-status" label="Order status" tabs={tabs} value={status} onChange={setStatus} />
    <ListingToolbar search={search} onSearchChange={setSearch} searchLabel="Search orders" filters={listing.filters}
      actions={<FormButton icon={<Plus size={15} />} disabled={!outlets.length} onClick={() => setOpen(true)}>Simulate POS Order</FormButton>} />
    <div className="erp-listing-content" role="tabpanel" id={`order-status-${status}-panel`} aria-labelledby={`order-status-${status}-tab`} tabIndex={0}>
      <div className="erp-listing-card-grid">{filtered.map(order => <ListingCard key={order.id} title={`Token #${order.tokenNumber}`} icon={<ReceiptText size={18} />}
        headerActions={<span className="erp-listing-status">{order.status}</span>}
        footer={<><span>AED {order.totalAmount.toFixed(2)} · {order.paymentMethod}</span>
          {order.status === 'BREWING' && <FormButton onClick={() => updateOrderStatus(order.id, 'READY')}>Mark Ready</FormButton>}
          {order.status === 'READY' && <FormButton onClick={() => updateOrderStatus(order.id, 'COMPLETED')}>Complete & Clear</FormButton>}
          {order.status === 'COMPLETED' && <span>Fulfilled</span>}
        </>}>
        <p>{order.outletName}</p><p>{order.orderNumber} · {order.orderType} · {order.createdAt}</p>
        <ul className="erp-listing-items">{order.items.map((item, index) => <li key={`${item.itemId}-${index}`}><span>{item.quantity} × {item.itemName}{item.modifiers?.length ? <small>{item.modifiers.join(', ')}</small> : null}</span><span>AED {item.totalPrice.toFixed(2)}</span></li>)}</ul>
      </ListingCard>)}</div>
      {!filtered.length && <div className="erp-listing-empty">No orders found.</div>}
    </div>
    {open && <FormModal open title="Simulate POS Order Entry" onClose={() => setOpen(false)} validateNative submitLabel="Dispatch to Kitchen Queue" onSubmit={event => {
      event.preventDefault(); const outlet = outlets.find(item => item.id === outletId); if (!outlet) return;
      addNewOrder({ id: `ord-${crypto.randomUUID()}`, orderNumber: `POS-${outlet.code.split('-')[1]}-${Date.now().toString().slice(-6)}`, outletId: outlet.id, outletName: outlet.name,
        items: [{ itemId: 'menu-01', itemName: 'Signature Karak Chai', quantity: 3, unitPrice: 3.5, totalPrice: 10.5 }, { itemId: 'menu-09', itemName: 'Egg & Cheese Malabar Parotta Roll', quantity: 2, unitPrice: 7.5, totalPrice: 15 }],
        totalAmount: 25.5, status: 'BREWING', orderType: channel, paymentMethod: 'Apple Pay', createdAt: 'Just now', elapsedSeconds: 15, tokenNumber: `K-${Math.floor(10 + Math.random() * 89)}` });
      setStatus('ALL'); setSearch(''); setOpen(false);
    }}><div className="erp-form-stack">
      <FormSelect label="Originating Outlet" required value={outletId} onChange={event => setOutletId(event.target.value)} options={outlets.map(item => ({ value: item.id, label: `${item.code} - ${item.name}` }))} />
      <FormSelect label="Order Channel" required value={channel} onChange={event => setChannel(event.target.value as LiveOrder['orderType'])} options={channels.map(value => ({ value, label: value }))} />
    </div></FormModal>}
  </ListingPage>;
};
