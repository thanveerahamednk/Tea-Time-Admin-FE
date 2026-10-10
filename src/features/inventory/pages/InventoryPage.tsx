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
  LinearProgress,
} from '@mui/material';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { useErpStore } from '../../../stores/useErpStore';
import type { InventoryItem } from '../../../types';

export const InventoryPage: React.FC = () => {
  const { inventory, updateInventoryStock } = useErpStore();

  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [stockAdjustment, setStockAdjustment] = useState<number>(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleOpenAdjust = (item: InventoryItem) => {
    setSelectedItem(item);
    setStockAdjustment(item.centralStock);
    setDialogOpen(true);
  };

  const handleSaveStock = () => {
    if (selectedItem) {
      updateInventoryStock(selectedItem.id, Number(stockAdjustment));
      setDialogOpen(false);
    }
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Central Commissary & Raw Ingredients
            </Typography>
            <Chip
              label="Al Quoz Central Warehouse"
              size="small"
              sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Real-time bulk stock on hand supplying daily deliveries to all 42 regional outlets.
          </Typography>
        </Box>
      </Box>

      {/* Stock Health Summary Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2, mb: 3 }}>
        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
              TOTAL MONITORED SKUs
            </Typography>
            <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', fontFamily: 'monospace' }}>
              {inventory.length} Key Ingredients
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#16A34A', mt: 0.5 }}>
              Ceylon Tea, Cardamom & Dairy primary lines
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
              LOW STOCK ALERTS
            </Typography>
            <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#EA580C', fontFamily: 'monospace' }}>
              {inventory.filter((i) => i.status !== 'OPTIMAL').length} Lines Approaching Par
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#EA580C', mt: 0.5 }}>
              8oz Paper Cups & Tapioca Boba
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
              COMMISSARY VALUE ON HAND
            </Typography>
            <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', fontFamily: 'monospace' }}>
              AED {inventory.reduce((sum, i) => sum + i.centralStock * i.costPerUnit, 0).toLocaleString()}
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#64748B', mt: 0.5 }}>
              Valued at weighted average landed cost
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Inventory Table */}
      <Card sx={{ bgcolor: '#FFFFFF' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>SKU Code</TableCell>
                <TableCell>Ingredient Name & Spec</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Central Stock</TableCell>
                <TableCell align="right">Reorder Threshold</TableCell>
                <TableCell align="right">Unit Cost</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Primary Supplier</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {inventory.map((item) => {
                const isOptimal = item.status === 'OPTIMAL';
                const isCritical = item.status === 'CRITICAL';
                return (
                  <TableRow key={item.id} hover>
                    <TableCell sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.78125rem' }}>
                      {item.sku}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontWeight: 700, fontSize: '0.84375rem', color: '#0F172A' }}>
                        {item.name}
                      </Typography>
                      <Typography sx={{ fontSize: '0.71875rem', color: '#64748B' }}>
                        Shelf life: {item.shelfLifeDays} days
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={item.category}
                        size="small"
                        sx={{ fontSize: '0.6875rem', bgcolor: '#F1F5F9', color: '#475569' }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Typography sx={{ fontWeight: 800, fontFamily: 'monospace', fontSize: '0.875rem', color: '#0F172A' }}>
                        {item.centralStock.toLocaleString()} {item.unit}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography sx={{ fontFamily: 'monospace', fontSize: '0.8125rem', color: '#64748B' }}>
                        {item.reorderLevel.toLocaleString()} {item.unit}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography sx={{ fontFamily: 'monospace', fontSize: '0.8125rem', color: '#0F172A', fontWeight: 600 }}>
                        AED {item.costPerUnit.toFixed(2)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={item.status.replace('_', ' ')}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.6875rem',
                          bgcolor: isOptimal ? '#F0FDF4' : isCritical ? '#FEF2F2' : '#FFF7ED',
                          color: isOptimal ? '#16A34A' : isCritical ? '#DC2626' : '#EA580C',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.78125rem', color: '#475569' }}>
                      {item.supplier}
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleOpenAdjust(item)}
                        sx={{ borderColor: '#CBD5E1', color: '#0F172A', fontSize: '0.71875rem', py: 0.3 }}
                      >
                        Adjust / Reorder
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Stock Adjustment Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>
          Adjust Stock: {selectedItem?.name}
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <Typography variant="body2" sx={{ color: '#64748B' }}>
            Current stock in central storage: {selectedItem?.centralStock} {selectedItem?.unit}
          </Typography>
          <TextField
            type="number"
            label={`Updated Quantity (${selectedItem?.unit})`}
            value={stockAdjustment}
            onChange={(e) => setStockAdjustment(Number(e.target.value))}
            fullWidth
            size="small"
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveStock} sx={{ bgcolor: '#DC2626', color: '#FFFFFF' }}>
            Save Stock Count
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
