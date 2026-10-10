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
  MenuItem,
  InputAdornment,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SearchIcon from '@mui/icons-material/Search';
import { useErpStore } from '../../../stores/useErpStore';
import { Expense } from '../../../types';

export const ExpensesPage: React.FC = () => {
  const { expenses, outlets, addExpense, selectedOutletId } = useErpStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // New Expense form state
  const [outletId, setOutletId] = useState(outlets[0]?.id || 'out-01');
  const [category, setCategory] = useState<Expense['category']>('Fresh Dairy & Milk');
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState<Expense['paymentMode']>('Bank Transfer');
  const [description, setDescription] = useState('');

  const filteredExpenses = expenses.filter((exp) => {
    const matchOutlet = selectedOutletId === 'ALL' || exp.outletId === selectedOutletId;
    const matchSearch =
      !searchTerm ||
      exp.voucherNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.outletName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchOutlet && matchSearch;
  });

  const totalExpenseAmount = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

  const handleCreateExpense = () => {
    if (!amount) return;
    const outlet = outlets.find((o) => o.id === outletId) || outlets[0];
    addExpense({
      voucherNo: `VCH-2026-${Math.floor(100 + Math.random() * 900)}`,
      outletId: outlet.id,
      outletName: outlet.name,
      category,
      amount: parseFloat(amount) || 0,
      date: new Date().toISOString().split('T')[0],
      paymentMode,
      status: 'APPROVED',
      description: description || `${category} standard replenishment`,
    });
    setAmount('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Operational Expenses Ledger
            </Typography>
            <Chip
              label={`AED ${totalExpenseAmount.toLocaleString()} Total Logged`}
              size="small"
              sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Store-level utility expenses, daily fresh milk procurements, and equipment maintenance vouchers.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setModalOpen(true)}
          sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700, '&:hover': { bgcolor: '#1E293B' } }}
        >
          Record Expense Voucher
        </Button>
      </Box>

      {/* Filter toolbar */}
      <Card sx={{ mb: 3, bgcolor: '#FFFFFF' }}>
        <CardContent sx={{ p: 2 }}>
          <TextField
            size="small"
            placeholder="Search expense voucher by number, outlet, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" sx={{ color: '#94A3B8' }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </CardContent>
      </Card>

      {/* Expenses Table */}
      <Card sx={{ bgcolor: '#FFFFFF' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Voucher No</TableCell>
                <TableCell>Outlet / Store</TableCell>
                <TableCell>Expense Category</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Payment Mode</TableCell>
                <TableCell>Expense Date</TableCell>
                <TableCell align="right">Amount (AED)</TableCell>
                <TableCell align="center">Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredExpenses.map((exp) => (
                <TableRow key={exp.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.8125rem', color: '#0F172A' }}>
                    {exp.voucherNo}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.84375rem', color: '#0F172A' }}>
                    {exp.outletName}
                  </TableCell>
                  <TableCell>
                    <Chip label={exp.category} size="small" sx={{ fontSize: '0.6875rem' }} />
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.8125rem', color: '#475569' }}>
                    {exp.description}
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.78125rem', color: '#64748B' }}>
                    {exp.paymentMode}
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.78125rem', color: '#64748B' }}>
                    {exp.date}
                  </TableCell>
                  <TableCell align="right" sx={{ fontFamily: 'monospace', fontWeight: 800, fontSize: '0.875rem', color: '#0F172A' }}>
                    AED {exp.amount.toLocaleString()}
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={exp.status}
                      size="small"
                      sx={{
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        bgcolor: exp.status === 'PAID' ? '#F0FDF4' : exp.status === 'APPROVED' ? '#EFF6FF' : '#FFF7ED',
                        color: exp.status === 'PAID' ? '#16A34A' : exp.status === 'APPROVED' ? '#2563EB' : '#EA580C',
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Record Expense Dialog */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Record Store Operational Expense</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField
            select
            label="Assigned Store / Outlet"
            value={outletId}
            onChange={(e) => setOutletId(e.target.value)}
            size="small"
            fullWidth
          >
            {outlets.map((o) => (
              <MenuItem key={o.id} value={o.id}>
                {o.code} - {o.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Expense Category"
            value={category}
            onChange={(e) => setCategory(e.target.value as any)}
            size="small"
            fullWidth
          >
            <MenuItem value="Fresh Dairy & Milk">Fresh Dairy & Milk</MenuItem>
            <MenuItem value="Store Utilities (DEWA)">Store Utilities (DEWA)</MenuItem>
            <MenuItem value="Packaging Cartons">Packaging Cartons</MenuItem>
            <MenuItem value="Tea Boiler Servicing">Tea Boiler Servicing</MenuItem>
            <MenuItem value="Store Sanitation & Hygiene">Store Sanitation & Hygiene</MenuItem>
          </TextField>

          <TextField
            label="Voucher Amount (AED)"
            type="number"
            placeholder="e.g. 1500"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            size="small"
            fullWidth
          />

          <TextField
            select
            label="Payment Mode"
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value as any)}
            size="small"
            fullWidth
          >
            <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
            <MenuItem value="Corporate Card">Corporate Card</MenuItem>
            <MenuItem value="Petty Cash">Petty Cash</MenuItem>
          </TextField>

          <TextField
            label="Description / Vendor Invoice Reference"
            placeholder="e.g. Daily fresh milk supply delivery receipt"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            size="small"
            fullWidth
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setModalOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateExpense} sx={{ bgcolor: '#DC2626', color: '#FFFFFF' }}>
            Submit Expense
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
