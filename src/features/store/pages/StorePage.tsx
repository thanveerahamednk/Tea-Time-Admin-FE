import React from 'react';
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
} from '@mui/material';
import StoreIcon from '@mui/icons-material/Store';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import { useErpStore } from '../../../stores/useErpStore';

export const StorePage: React.FC = () => {
  const { storeTerminals, outlets, selectedOutletId } = useErpStore();

  const filteredTerminals = storeTerminals.filter((t) => {
    return selectedOutletId === 'ALL' || t.outletId === selectedOutletId;
  });

  const activeStore = outlets.find((o) => o.id === selectedOutletId);

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Store Operations & POS Terminals
            </Typography>
            <Chip
              label={selectedOutletId === 'ALL' ? '42 Outlets POS Network' : activeStore?.code || 'Active Store'}
              size="small"
              sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Real-time cashier counter status, Drive-Thru window POS, and kitchen display terminals.
          </Typography>
        </Box>
      </Box>

      {/* Store Quick Overview Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2, mb: 3 }}>
        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
              TERMINAL UPTIME SLA
            </Typography>
            <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#16A34A', fontFamily: 'monospace' }}>
              99.9% Online
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#64748B', mt: 0.5 }}>
              All counter devices synchronized with HQ
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
              DRIVE-THRU ACTIVE LANES
            </Typography>
            <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#EA580C', fontFamily: 'monospace' }}>
              14 Lanes Open
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#64748B', mt: 0.5 }}>
              Peak hours dual-window fulfillment
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
              KITCHEN KDS SCREENS
            </Typography>
            <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', fontFamily: 'monospace' }}>
              42 Kitchen Displays
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#64748B', mt: 0.5 }}>
              Live brewing ticket dispatch
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Terminals Table */}
      <Card sx={{ bgcolor: '#FFFFFF' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Terminal ID</TableCell>
                <TableCell>Branch Outlet</TableCell>
                <TableCell>Hardware Role</TableCell>
                <TableCell>Heartbeat Ping</TableCell>
                <TableCell align="right">Today Receipts</TableCell>
                <TableCell align="right">Terminal Sales</TableCell>
                <TableCell align="center">Device Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTerminals.map((t) => {
                const isOnline = t.status === 'ONLINE' || t.status === 'BUSY';
                return (
                  <TableRow key={t.id} hover>
                    <TableCell sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.8125rem', color: '#0F172A' }}>
                      {t.terminalCode}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#0F172A' }}>
                      {t.outletName}
                    </TableCell>
                    <TableCell>
                      <Chip label={t.terminalType} size="small" sx={{ fontSize: '0.6875rem' }} />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.78125rem', color: '#64748B', fontFamily: 'monospace' }}>
                      {t.lastPing}
                    </TableCell>
                    <TableCell align="right" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                      {t.todayTransactions} receipts
                    </TableCell>
                    <TableCell align="right" sx={{ fontFamily: 'monospace', fontWeight: 800, color: '#0F172A' }}>
                      AED {t.todayVolume.toLocaleString()}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={t.status}
                        size="small"
                        sx={{
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          bgcolor: t.status === 'BUSY' ? '#FFF7ED' : isOnline ? '#F0FDF4' : '#FEF2F2',
                          color: t.status === 'BUSY' ? '#EA580C' : isOnline ? '#16A34A' : '#DC2626',
                        }}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};
