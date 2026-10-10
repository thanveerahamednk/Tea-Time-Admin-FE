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
  Divider,
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import PrintIcon from '@mui/icons-material/Print';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import PaymentsIcon from '@mui/icons-material/Payments';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import { useErpStore } from '../../../stores/useErpStore';

export const FinancialReportsPage: React.FC = () => {
  const { outlets } = useErpStore();

  const totalGross = outlets.reduce((sum, o) => sum + o.dailyRevenue, 0);
  const vatCollected = totalGross * 0.05;
  const netRevenue = totalGross - vatCollected;

  // Tender breakdowns
  const cashShare = Math.round(totalGross * 0.28);
  const cardShare = Math.round(totalGross * 0.42);
  const applePayShare = Math.round(totalGross * 0.18);
  const aggregatorShare = Math.round(totalGross * 0.12);

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Daily Z-Reconciliation & Commercial Audits
            </Typography>
            <Chip
              label="End-of-Day Audit"
              size="small"
              sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Consolidated cash, card terminals, and delivery aggregator ledger across 42 stores.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            variant="outlined"
            startIcon={<PrintIcon />}
            onClick={() => window.print()}
            sx={{ borderColor: '#CBD5E1', color: '#0F172A' }}
          >
            Print Z-Report
          </Button>
          <Button
            variant="contained"
            startIcon={<FileDownloadIcon />}
            onClick={() => alert('Exporting Consolidated 42 Outlets Financial Ledger to Excel/CSV...')}
            sx={{ bgcolor: '#DC2626', color: '#FFFFFF', '&:hover': { bgcolor: '#B91C1C' } }}
          >
            Export Audit Ledger
          </Button>
        </Box>
      </Box>

      {/* Tender Channel Strip */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <PaymentsIcon sx={{ color: '#16A34A', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
                CASH COLLECTION (28%)
              </Typography>
            </Box>
            <Typography sx={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'monospace', color: '#0F172A' }}>
              AED {cashShare.toLocaleString()}
            </Typography>
            <Typography sx={{ fontSize: '0.71875rem', color: '#64748B' }}>In branch safe deposit drop</Typography>
          </CardContent>
        </Card>

        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <CreditCardIcon sx={{ color: '#0284C7', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
                CREDIT / DEBIT (42%)
              </Typography>
            </Box>
            <Typography sx={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'monospace', color: '#0F172A' }}>
              AED {cardShare.toLocaleString()}
            </Typography>
            <Typography sx={{ fontSize: '0.71875rem', color: '#64748B' }}>Network POS Terminal EFT</Typography>
          </CardContent>
        </Card>

        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <AccountBalanceWalletIcon sx={{ color: '#EA580C', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
                APPLE PAY & CONTACTLESS (18%)
              </Typography>
            </Box>
            <Typography sx={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'monospace', color: '#0F172A' }}>
              AED {applePayShare.toLocaleString()}
            </Typography>
            <Typography sx={{ fontSize: '0.71875rem', color: '#64748B' }}>Drive-thru quick NFC</Typography>
          </CardContent>
        </Card>

        <Card sx={{ bgcolor: '#FFFFFF' }}>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <DeliveryDiningIcon sx={{ color: '#DC2626', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>
                AGGREGATORS (12%)
              </Typography>
            </Box>
            <Typography sx={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'monospace', color: '#0F172A' }}>
              AED {aggregatorShare.toLocaleString()}
            </Typography>
            <Typography sx={{ fontSize: '0.71875rem', color: '#64748B' }}>Talabat & Noon Settlement</Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Z-Report Table by Outlet */}
      <Card sx={{ bgcolor: '#FFFFFF' }}>
        <CardContent sx={{ p: 2.5, pb: '12px !important' }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.5 }}>
            Consolidated Branch Z-Audit Matrix
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748B', mb: 2 }}>
            Daily closing register totals verified against central accounting sync.
          </Typography>

          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Branch Code</TableCell>
                  <TableCell>Outlet Name</TableCell>
                  <TableCell>City & Zone</TableCell>
                  <TableCell align="right">Gross Sales</TableCell>
                  <TableCell align="right">VAT (5%)</TableCell>
                  <TableCell align="right">Net Sales</TableCell>
                  <TableCell align="right">Total Receipts</TableCell>
                  <TableCell align="center">Shift Audit</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {outlets.slice(0, 15).map((outlet) => {
                  const vat = outlet.dailyRevenue * 0.05;
                  const net = outlet.dailyRevenue - vat;
                  return (
                    <TableRow key={outlet.id} hover>
                      <TableCell sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.78125rem' }}>
                        {outlet.code}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#0F172A' }}>
                        {outlet.name}
                      </TableCell>
                      <TableCell sx={{ color: '#64748B', fontSize: '0.78125rem' }}>
                        {outlet.city}
                      </TableCell>
                      <TableCell align="right" sx={{ fontFamily: 'monospace', fontWeight: 800 }}>
                        AED {outlet.dailyRevenue.toLocaleString()}
                      </TableCell>
                      <TableCell align="right" sx={{ fontFamily: 'monospace', color: '#64748B' }}>
                        AED {vat.toFixed(2)}
                      </TableCell>
                      <TableCell align="right" sx={{ fontFamily: 'monospace', fontWeight: 700, color: '#16A34A' }}>
                        AED {net.toFixed(2)}
                      </TableCell>
                      <TableCell align="right" sx={{ fontFamily: 'monospace' }}>
                        {outlet.ordersCountToday}
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label="Z-BALANCED"
                          size="small"
                          sx={{ fontSize: '0.625rem', fontWeight: 800, bgcolor: '#F0FDF4', color: '#16A34A' }}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};
