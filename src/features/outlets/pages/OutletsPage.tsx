import React, { useState, useMemo } from 'react';
import {
  useLegacyTable as useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  LegacyColumnDef as ColumnDef,
} from '@tanstack/react-table/legacy';
import { flexRender } from '@tanstack/react-table';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Drawer,
  IconButton,
  Divider,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import StorefrontIcon from '@mui/icons-material/Storefront';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AddIcon from '@mui/icons-material/Add';
import { useErpStore } from '../../../stores/useErpStore';
import type { Outlet } from '../../../types';
import { CreateOutletModal } from '../components/CreateOutletModal';

export const OutletsPage: React.FC = () => {
  const { outlets, setSelectedOutletId, selectedOutletId } = useErpStore();

  const [globalFilter, setGlobalFilter] = useState('');
  const [cityFilter, setCityFilter] = useState('ALL');
  const [formatFilter, setFormatFilter] = useState('ALL');
  const [selectedDrawerOutlet, setSelectedDrawerOutlet] = useState<Outlet | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Filtered dataset
  const filteredData = useMemo(() => {
    return outlets.filter((item) => {
      const matchCity = cityFilter === 'ALL' || item.city === cityFilter;
      const matchFormat = formatFilter === 'ALL' || item.format === formatFilter;
      const matchGlobal =
        !globalFilter ||
        item.name.toLowerCase().includes(globalFilter.toLowerCase()) ||
        item.code.toLowerCase().includes(globalFilter.toLowerCase()) ||
        item.city.toLowerCase().includes(globalFilter.toLowerCase()) ||
        item.managerName.toLowerCase().includes(globalFilter.toLowerCase());

      return matchCity && matchFormat && matchGlobal;
    });
  }, [outlets, cityFilter, formatFilter, globalFilter]);

  // Unique cities list
  const uniqueCities = useMemo(() => {
    return Array.from(new Set(outlets.map((o) => o.city)));
  }, [outlets]);

  // Column definitions using TanStack React Table
  const columns = useMemo<ColumnDef<Outlet>[]>(
    () => [
      {
        accessorKey: 'code',
        header: 'Branch Code',
        cell: (info) => (
          <Typography sx={{ fontWeight: 700, fontFamily: 'monospace', fontSize: '0.8125rem', color: '#0F172A' }}>
            {info.getValue() as string}
          </Typography>
        ),
      },
      {
        accessorKey: 'name',
        header: 'Outlet Name & Location',
        cell: (info) => {
          const row = info.row.original;
          return (
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: '0.84375rem', color: '#0F172A' }}>
                {row.name}
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', color: '#64748B' }}>
                {row.city} · {row.region}
              </Typography>
            </Box>
          );
        },
      },
      {
        accessorKey: 'format',
        header: 'Format',
        cell: (info) => {
          const val = info.getValue() as string;
          return (
            <Chip
              label={val}
              size="small"
              sx={{
                fontSize: '0.71875rem',
                fontWeight: 600,
                bgcolor:
                  val === 'Drive-Thru'
                    ? '#FFF7ED'
                    : val === 'Mall Outlet'
                    ? '#F0F9FF'
                    : val === 'High-Street Cafe'
                    ? '#F8FAFC'
                    : '#FEF2F2',
                color:
                  val === 'Drive-Thru'
                    ? '#EA580C'
                    : val === 'Mall Outlet'
                    ? '#0284C7'
                    : val === 'High-Street Cafe'
                    ? '#334155'
                    : '#DC2626',
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.06)',
              }}
            />
          );
        },
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => {
          const val = info.getValue() as string;
          return (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: val === 'PEAK_HOURS' ? '#EA580C' : '#16A34A',
                }}
              />
              <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: val === 'PEAK_HOURS' ? '#EA580C' : '#16A34A' }}>
                {val === 'PEAK_HOURS' ? 'Peak Rush' : 'Active'}
              </Typography>
            </Box>
          );
        },
      },
      {
        accessorKey: 'dailyRevenue',
        header: 'Revenue Today',
        cell: (info) => {
          const val = info.getValue() as number;
          const target = info.row.original.dailyTarget;
          const pct = Math.round((val / target) * 100);
          return (
            <Box>
              <Typography sx={{ fontWeight: 700, fontFamily: 'monospace', fontSize: '0.875rem', color: '#0F172A' }}>
                AED {val.toLocaleString()}
              </Typography>
              <Typography sx={{ fontSize: '0.71875rem', color: pct >= 100 ? '#16A34A' : '#EA580C', fontWeight: 600 }}>
                {pct}% of target
              </Typography>
            </Box>
          );
        },
      },
      {
        accessorKey: 'ordersCountToday',
        header: 'Orders / Teas',
        cell: (info) => (
          <Typography sx={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '0.8125rem', color: '#334155' }}>
            {(info.getValue() as number).toLocaleString()} cups
          </Typography>
        ),
      },
      {
        accessorKey: 'averageBrewTimeMinutes',
        header: 'Avg Ticket',
        cell: (info) => (
          <Typography sx={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '0.8125rem', color: '#0F172A' }}>
            {info.getValue() as number}m
          </Typography>
        ),
      },
      {
        accessorKey: 'managerName',
        header: 'Store Manager',
        cell: (info) => (
          <Typography sx={{ fontSize: '0.8125rem', color: '#475569' }}>
            {info.getValue() as string}
          </Typography>
        ),
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: (info) => {
          const row = info.row.original;
          return (
            <Button
              size="small"
              variant="text"
              onClick={() => setSelectedDrawerOutlet(row)}
              sx={{ color: '#DC2626', fontWeight: 700, fontSize: '0.75rem', minWidth: 'auto', p: 0.5 }}
            >
              View Hub →
            </Button>
          );
        },
      },
    ],
    []
  );

  // TanStack Table Instance
  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 12,
      },
    },
  });

  return (
    <Box sx={{ pb: 4 }}>
      {/* Page Header */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2, mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              40+ Outlets Management Matrix
            </Typography>
            <Chip
              label={`${outlets.length} Branches Network`}
              size="small"
              sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Comprehensive directory of all 42 high-street cafes, drive-thru hubs, and mall outlets across the UAE & GCC.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setIsCreateModalOpen(true)}
          sx={{
            bgcolor: '#DC2626',
            '&:hover': { bgcolor: '#B91C1C' },
            fontWeight: 700,
            textTransform: 'none',
            px: 2.5,
            py: 1,
            borderRadius: 2,
            boxShadow: '0 4px 6px -1px rgba(220, 38, 38, 0.25)',
          }}
        >
          Create New Outlet
        </Button>
      </Box>

      {/* Filter Toolbar */}
      <Card sx={{ mb: 3, bgcolor: '#FFFFFF' }}>
        <CardContent sx={{ p: 2, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, alignItems: 'center' }}>
          <TextField
            size="small"
            placeholder="Search by outlet name, code, manager, city..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            sx={{ flexGrow: 1, minWidth: { xs: '100%', md: 320 } }}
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

          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Filter City</InputLabel>
            <Select
              value={cityFilter}
              label="Filter City"
              onChange={(e) => setCityFilter(e.target.value)}
            >
              <MenuItem value="ALL">All Cities ({outlets.length})</MenuItem>
              {uniqueCities.map((city) => (
                <MenuItem key={city} value={city}>
                  {city}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 170 }}>
            <InputLabel>Outlet Format</InputLabel>
            <Select
              value={formatFilter}
              label="Outlet Format"
              onChange={(e) => setFormatFilter(e.target.value)}
            >
              <MenuItem value="ALL">All Formats</MenuItem>
              <MenuItem value="Drive-Thru">Drive-Thru</MenuItem>
              <MenuItem value="High-Street Cafe">High-Street Cafe</MenuItem>
              <MenuItem value="Mall Outlet">Mall Outlet</MenuItem>
              <MenuItem value="Express Kiosk">Express Kiosk</MenuItem>
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      {/* TanStack Table Container */}
      <Card sx={{ bgcolor: '#FFFFFF', overflow: 'hidden' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableCell key={header.id}>
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => setSelectedDrawerOutlet(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Table Pagination */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderTop: '1px solid #E2E8F0' }}>
          <Typography sx={{ color: '#64748B', fontSize: '0.8125rem' }}>
            Showing {table.getRowModel().rows.length} of {filteredData.length} branches
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="outlined"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              sx={{ borderColor: '#CBD5E1', color: '#0F172A' }}
            >
              Previous Page
            </Button>
            <Button
              size="small"
              variant="outlined"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              sx={{ borderColor: '#CBD5E1', color: '#0F172A' }}
            >
              Next Page
            </Button>
          </Box>
        </Box>
      </Card>

      {/* Outlet Details Drawer */}
      <Drawer
        anchor="right"
        open={Boolean(selectedDrawerOutlet)}
        onClose={() => setSelectedDrawerOutlet(null)}
        slotProps={{
          paper: {
            sx: { width: { xs: 340, sm: 440 }, p: 3, bgcolor: '#FFFFFF' },
          },
        }}
      >
        {selectedDrawerOutlet && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Chip
                  label={selectedDrawerOutlet.code}
                  size="small"
                  sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700, fontFamily: 'monospace', mb: 1 }}
                />
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#0F172A' }}>
                  {selectedDrawerOutlet.name}
                </Typography>
                <Typography sx={{ color: '#64748B', fontSize: '0.84375rem' }}>
                  {selectedDrawerOutlet.city} · {selectedDrawerOutlet.region}
                </Typography>
              </Box>
              <IconButton onClick={() => setSelectedDrawerOutlet(null)} size="small">
                <CloseIcon />
              </IconButton>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ p: 2, bgcolor: '#F8FAFC', borderRadius: 2, border: '1px solid #E2E8F0' }}>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700, display: 'block' }}>
                  DAILY OPERATIONAL REVENUE
                </Typography>
                <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', fontFamily: 'monospace', my: 0.5 }}>
                  AED {selectedDrawerOutlet.dailyRevenue.toLocaleString()}
                </Typography>
                <Typography sx={{ fontSize: '0.78125rem', color: '#16A34A', fontWeight: 600 }}>
                  Target: AED {selectedDrawerOutlet.dailyTarget.toLocaleString()} ({Math.round((selectedDrawerOutlet.dailyRevenue / selectedDrawerOutlet.dailyTarget) * 100)}%)
                </Typography>
              </Box>

              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
                <Box sx={{ p: 1.5, bgcolor: '#F8FAFC', borderRadius: 2 }}>
                  <Typography variant="caption" sx={{ color: '#64748B' }}>Store Format</Typography>
                  <Typography sx={{ fontWeight: 700, color: '#0F172A', fontSize: '0.875rem' }}>
                    {selectedDrawerOutlet.format}
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, bgcolor: '#F8FAFC', borderRadius: 2 }}>
                  <Typography variant="caption" sx={{ color: '#64748B' }}>Seating Capacity</Typography>
                  <Typography sx={{ fontWeight: 700, color: '#0F172A', fontSize: '0.875rem' }}>
                    {selectedDrawerOutlet.seatingCapacity} seats
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, bgcolor: '#F8FAFC', borderRadius: 2 }}>
                  <Typography variant="caption" sx={{ color: '#64748B' }}>Fulfillment SLA</Typography>
                  <Typography sx={{ fontWeight: 700, color: '#0F172A', fontSize: '0.875rem' }}>
                    {selectedDrawerOutlet.averageBrewTimeMinutes} mins avg
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, bgcolor: '#F8FAFC', borderRadius: 2 }}>
                  <Typography variant="caption" sx={{ color: '#64748B' }}>Stock Health</Typography>
                  <Typography sx={{ fontWeight: 700, color: '#16A34A', fontSize: '0.875rem' }}>
                    {selectedDrawerOutlet.stockHealthPercentage}% Optimal
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ p: 2, bgcolor: '#F8FAFC', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F172A', mb: 1 }}>
                  Management & Contact
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <PersonIcon sx={{ color: '#64748B', fontSize: 18 }} />
                  <Typography sx={{ fontSize: '0.8125rem', color: '#0F172A', fontWeight: 600 }}>
                    {selectedDrawerOutlet.managerName} (Branch General Manager)
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <PhoneIcon sx={{ color: '#64748B', fontSize: 18 }} />
                  <Typography sx={{ fontSize: '0.8125rem', color: '#0F172A', fontFamily: 'monospace' }}>
                    {selectedDrawerOutlet.phone}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTimeIcon sx={{ color: '#64748B', fontSize: 18 }} />
                  <Typography sx={{ fontSize: '0.8125rem', color: '#0F172A' }}>
                    {selectedDrawerOutlet.openingHours}
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                fullWidth
                onClick={() => {
                  setSelectedOutletId(selectedDrawerOutlet.id);
                  setSelectedDrawerOutlet(null);
                }}
                sx={{
                  bgcolor: '#DC2626',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  py: 1.25,
                  '&:hover': { bgcolor: '#B91C1C' },
                }}
              >
                Set as Global Scope Filter ({selectedDrawerOutlet.code})
              </Button>
            </Box>
          </Box>
        )}
      </Drawer>

      {/* Create New Outlet Modal */}
      <CreateOutletModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </Box>
  );
};
