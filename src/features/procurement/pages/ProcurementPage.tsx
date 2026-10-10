import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { useErpStore } from '../../../stores/useErpStore';
import type { PurchaseOrder } from '../../../types';

export const ProcurementPage: React.FC = () => {
  const { purchaseOrders, createPurchaseOrder } = useErpStore();
  const [modalOpen, setModalOpen] = useState(false);

  const [poSupplier, setPoSupplier] = useState('');
  const [poAmount, setPoAmount] = useState('');
  const [poDestination, setPoDestination] = useState('Central Commissary Warehouse - Al Quoz');

  const handleCreatePo = () => {
    if (!poSupplier || !poAmount) return;
    createPurchaseOrder({
      poNumber: `PO-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      supplierName: poSupplier,
      issueDate: new Date().toISOString().split('T')[0],
      expectedDelivery: '2026-10-18',
      totalAmount: parseFloat(poAmount) || 0,
      itemsCount: 5,
      status: 'DRAFT',
      destination: poDestination,
    });
    setPoSupplier('');
    setPoAmount('');
    setModalOpen(false);
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Supply Chain & Vendor Purchase Orders
            </Typography>
            <Chip
              label="Procurement Hub"
              size="small"
              sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Direct import contracts with tea estates in Sri Lanka, dairy dairies in Al Ain, and packaging suppliers.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setModalOpen(true)}
          sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700, '&:hover': { bgcolor: '#B91C1C' } }}
        >
          Draft New Purchase Order
        </Button>
      </Box>

      {/* PO Table */}
      <Card sx={{ bgcolor: '#FFFFFF' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>PO Number</TableCell>
                <TableCell>Supplier / Vendor</TableCell>
                <TableCell>Issue Date</TableCell>
                <TableCell>Expected Delivery</TableCell>
                <TableCell>Destination Logistics</TableCell>
                <TableCell align="right">Total Value</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {purchaseOrders.map((po) => (
                <TableRow key={po.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.84375rem', color: '#0F172A' }}>
                    {po.poNumber}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.84375rem', color: '#0F172A' }}>
                    {po.supplierName}
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.8125rem', color: '#64748B' }}>
                    {po.issueDate}
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.8125rem', color: '#64748B' }}>
                    {po.expectedDelivery}
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.78125rem', color: '#475569' }}>
                    {po.destination}
                  </TableCell>
                  <TableCell align="right">
                    <Typography sx={{ fontWeight: 800, fontFamily: 'monospace', fontSize: '0.875rem', color: '#0F172A' }}>
                      AED {po.totalAmount.toLocaleString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={po.status.replace('_', ' ')}
                      size="small"
                      sx={{
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        bgcolor:
                          po.status === 'RECEIVED'
                            ? '#F0FDF4'
                            : po.status === 'IN_TRANSIT'
                            ? '#FFF7ED'
                            : '#F8FAFC',
                        color:
                          po.status === 'RECEIVED'
                            ? '#16A34A'
                            : po.status === 'IN_TRANSIT'
                            ? '#EA580C'
                            : '#475569',
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Draft PO Dialog */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Draft Supplier Purchase Order</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField
            label="Supplier / Vendor Organization"
            placeholder="e.g. Ceylon Tea Export Ltd. or Al Ain Dairy"
            value={poSupplier}
            onChange={(e) => setPoSupplier(e.target.value)}
            fullWidth
            size="small"
          />
          <TextField
            label="Total PO Value (AED)"
            placeholder="e.g. 75000"
            type="number"
            value={poAmount}
            onChange={(e) => setPoAmount(e.target.value)}
            fullWidth
            size="small"
          />
          <TextField
            label="Delivery Receiving Hub"
            value={poDestination}
            onChange={(e) => setPoDestination(e.target.value)}
            fullWidth
            size="small"
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setModalOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreatePo} sx={{ bgcolor: '#DC2626', color: '#FFFFFF' }}>
            Submit for Commercial Approval
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
