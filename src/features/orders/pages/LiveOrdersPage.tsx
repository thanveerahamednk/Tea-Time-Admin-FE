import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Grid,
  Divider,
  Tabs,
  Tab,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AddIcon from '@mui/icons-material/Add';
import { useErpStore } from '../../../stores/useErpStore';
import type { LiveOrder, OrderStatus } from '../../../types';

export const LiveOrdersPage: React.FC = () => {
  const { orders, updateOrderStatus, addNewOrder, outlets, selectedOutletId } = useErpStore();
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [newOrderModalOpen, setNewOrderModalOpen] = useState(false);

  // New simulated order form state
  const [newOrderOutlet, setNewOrderOutlet] = useState(outlets[0]?.id || 'out-01');
  const [newOrderType, setNewOrderType] = useState<LiveOrder['orderType']>('Drive-Thru');

  const filteredOrders = orders.filter((o) => {
    const matchOutlet = selectedOutletId === 'ALL' || o.outletId === selectedOutletId;
    const matchStatus = statusFilter === 'ALL' || o.status === statusFilter;
    return matchOutlet && matchStatus;
  });

  const handleSimulateNewOrder = () => {
    const outlet = outlets.find((o) => o.id === newOrderOutlet) || outlets[0];
    const newOrd: LiveOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: `POS-${outlet.code.split('-')[1]}-${Math.floor(1000 + Math.random() * 9000)}`,
      outletId: outlet.id,
      outletName: outlet.name,
      items: [
        { itemId: 'menu-01', itemName: 'Signature Karak Chai', quantity: 3, unitPrice: 3.5, totalPrice: 10.5 },
        { itemId: 'menu-09', itemName: 'Egg & Cheese Malabar Parotta Roll', quantity: 2, unitPrice: 7.5, totalPrice: 15.0 },
      ],
      totalAmount: 25.5,
      status: 'BREWING',
      orderType: newOrderType,
      paymentMethod: 'Apple Pay',
      createdAt: 'Just now',
      elapsedSeconds: 15,
      tokenNumber: `K-${Math.floor(10 + Math.random() * 89)}`,
    };
    addNewOrder(newOrd);
    setNewOrderModalOpen(false);
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Live POS Kitchen Display Stream
            </Typography>
            <Chip
              label="Live KDS"
              size="small"
              sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Real-time brewing and fulfillment queue feeding from 40+ POS terminals across the network.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setNewOrderModalOpen(true)}
          sx={{ bgcolor: '#0F172A', '&:hover': { bgcolor: '#1E293B' }, fontWeight: 700 }}
        >
          Simulate POS Order
        </Button>
      </Box>

      {/* Tabs Filter */}
      <Box sx={{ mb: 3, borderBottom: '1px solid #E2E8F0' }}>
        <Tabs
          value={statusFilter}
          onChange={(_, val) => setStatusFilter(val)}
          sx={{
            '& .MuiTab-root': { fontWeight: 700, fontSize: '0.84375rem', textTransform: 'none' },
            '& .Mui-selected': { color: '#DC2626 !important' },
            '& .MuiTabs-indicator': { bgcolor: '#DC2626' },
          }}
        >
          <Tab label={`All Active (${orders.length})`} value="ALL" />
          <Tab label={`Brewing (${orders.filter((o) => o.status === 'BREWING').length})`} value="BREWING" />
          <Tab label={`Ready for Pickup (${orders.filter((o) => o.status === 'READY').length})`} value="READY" />
          <Tab label={`Dispatched (${orders.filter((o) => o.status === 'DISPATCHED').length})`} value="DISPATCHED" />
          <Tab label={`Completed (${orders.filter((o) => o.status === 'COMPLETED').length})`} value="COMPLETED" />
        </Tabs>
      </Box>

      {/* Orders Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
          gap: 2.5,
        }}
      >
        {filteredOrders.map((order) => {
          const isBrewing = order.status === 'BREWING';
          const isReady = order.status === 'READY';
          return (
            <Card
              key={order.id}
              sx={{
                bgcolor: '#FFFFFF',
                border: '1px solid',
                borderColor: isBrewing ? '#FCA5A5' : isReady ? '#86EFAC' : '#E2E8F0',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Header Ticket Strip */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontWeight: 800, fontSize: '1.125rem', fontFamily: 'monospace', color: '#0F172A' }}>
                        Token #{order.tokenNumber}
                      </Typography>
                      <Chip
                        label={order.orderType}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          bgcolor: order.orderType === 'Drive-Thru' ? '#FFF7ED' : '#F8FAFC',
                          color: order.orderType === 'Drive-Thru' ? '#EA580C' : '#334155',
                        }}
                      />
                    </Box>
                    <Typography sx={{ fontSize: '0.78125rem', color: '#64748B', fontWeight: 600 }}>
                      {order.outletName}
                    </Typography>
                  </Box>

                  <Box sx={{ textAlign: 'right' }}>
                    <Chip
                      label={order.status}
                      size="small"
                      sx={{
                        fontSize: '0.71875rem',
                        fontWeight: 700,
                        bgcolor: isBrewing ? '#FEF2F2' : isReady ? '#F0FDF4' : '#F8FAFC',
                        color: isBrewing ? '#DC2626' : isReady ? '#16A34A' : '#475569',
                      }}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5, justifyContent: 'flex-end' }}>
                      <AccessTimeIcon sx={{ fontSize: 13, color: '#94A3B8' }} />
                      <Typography sx={{ fontSize: '0.71875rem', color: '#94A3B8' }}>
                        {order.createdAt}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Divider sx={{ my: 1.5 }} />

                {/* Items List */}
                <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                  {order.items.map((item, idx) => (
                    <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: '0.84375rem', color: '#0F172A' }}>
                          <span style={{ color: '#DC2626', marginRight: 6 }}>{item.quantity}x</span>
                          {item.itemName}
                        </Typography>
                        {item.modifiers && (
                          <Typography sx={{ fontSize: '0.71875rem', color: '#EA580C', pl: 3 }}>
                            ★ {item.modifiers.join(', ')}
                          </Typography>
                        )}
                      </Box>
                      <Typography sx={{ fontWeight: 600, fontSize: '0.8125rem', color: '#64748B', fontFamily: 'monospace' }}>
                        AED {item.totalPrice.toFixed(2)}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                {/* Footer and Action */}
                <Box sx={{ pt: 1.5, borderTop: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748B', display: 'block' }}>Total Paid ({order.paymentMethod})</Typography>
                    <Typography sx={{ fontWeight: 800, fontSize: '1rem', fontFamily: 'monospace', color: '#0F172A' }}>
                      AED {order.totalAmount.toFixed(2)}
                    </Typography>
                  </Box>

                  {isBrewing && (
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => updateOrderStatus(order.id, 'READY')}
                      sx={{ bgcolor: '#16A34A', color: '#FFFFFF', fontWeight: 700, fontSize: '0.75rem', '&:hover': { bgcolor: '#15803D' } }}
                    >
                      Mark Ready
                    </Button>
                  )}

                  {isReady && (
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => updateOrderStatus(order.id, 'COMPLETED')}
                      sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700, fontSize: '0.75rem' }}
                    >
                      Complete & Clear
                    </Button>
                  )}

                  {order.status === 'COMPLETED' && (
                    <Typography sx={{ color: '#16A34A', fontSize: '0.75rem', fontWeight: 700 }}>
                      ✓ Fulfilled
                    </Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {/* Dialog for Simulating New POS Order */}
      <Dialog open={newOrderModalOpen} onClose={() => setNewOrderModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, color: '#0F172A' }}>
          Simulate POS Order Entry
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField
            select
            label="Originating Branch Outlet"
            size="small"
            fullWidth
            value={newOrderOutlet}
            onChange={(e) => setNewOrderOutlet(e.target.value)}
          >
            {outlets.map((o) => (
              <MenuItem key={o.id} value={o.id}>
                {o.code} - {o.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Order Channel"
            size="small"
            fullWidth
            value={newOrderType}
            onChange={(e) => setNewOrderType(e.target.value as any)}
          >
            <MenuItem value="Drive-Thru">Drive-Thru</MenuItem>
            <MenuItem value="Dine-In">Dine-In</MenuItem>
            <MenuItem value="Takeaway">Takeaway</MenuItem>
            <MenuItem value="Delivery (Talabat)">Delivery (Talabat)</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setNewOrderModalOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSimulateNewOrder} sx={{ bgcolor: '#DC2626', color: '#FFFFFF' }}>
            Dispatch to Kitchen Queue
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
