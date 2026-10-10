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
  Switch,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import { useErpStore } from '../../../stores/useErpStore';
import type { MenuItem as MenuItemType } from '../../../types';

export const MenuManagementPage: React.FC = () => {
  const { menuItems, toggleMenuItemAvailability } = useErpStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const filteredItems = menuItems.filter((item) => {
    const matchCategory = categoryFilter === 'ALL' || item.category === categoryFilter;
    const matchSearch =
      !searchTerm ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nameAr.includes(searchTerm);
    return matchCategory && matchSearch;
  });

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Menu Engineering & Recipe Margins
            </Typography>
            <Chip
              label="Standardized BOM"
              size="small"
              sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Central recipe specifications, food cost variances, and outlet availability controls.
          </Typography>
        </Box>
      </Box>

      {/* Filter toolbar */}
      <Card sx={{ mb: 3, bgcolor: '#FFFFFF' }}>
        <CardContent sx={{ p: 2, display: 'flex', gap: 2 }}>
          <TextField
            size="small"
            placeholder="Search beverage, food item or Arabic name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ flexGrow: 1 }}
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

          <FormControl size="small" sx={{ minWidth: 220 }}>
            <InputLabel>Category Filter</InputLabel>
            <Select
              value={categoryFilter}
              label="Category Filter"
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <MenuItem value="ALL">All Categories</MenuItem>
              <MenuItem value="Signature Karak & Teas">Signature Karak & Teas</MenuItem>
              <MenuItem value="Specialty Hot Teas">Specialty Hot Teas</MenuItem>
              <MenuItem value="Iced Brews & Refreshers">Iced Brews & Refreshers</MenuItem>
              <MenuItem value="Fresh Parottas & Rolls">Fresh Parottas & Rolls</MenuItem>
              <MenuItem value="Club Sandwiches">Club Sandwiches</MenuItem>
              <MenuItem value="Pastries & Samosas">Pastries & Samosas</MenuItem>
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      {/* Menu Table */}
      <Card sx={{ bgcolor: '#FFFFFF' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Code</TableCell>
                <TableCell>Item Name & Arabic</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Cost of Goods (BOM)</TableCell>
                <TableCell align="right">Selling Price</TableCell>
                <TableCell align="right">Gross Margin</TableCell>
                <TableCell align="right">Daily Network Volume</TableCell>
                <TableCell align="center">Active Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.78125rem' }}>
                    {item.code}
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.84375rem', color: '#0F172A' }}>
                      {item.name}
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#64748B', fontFamily: 'serif' }}>
                      {item.nameAr}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={item.category} size="small" sx={{ fontSize: '0.6875rem' }} />
                  </TableCell>
                  <TableCell align="right">
                    <Typography sx={{ fontFamily: 'monospace', fontSize: '0.8125rem', color: '#64748B' }}>
                      AED {item.costPrice.toFixed(2)}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography sx={{ fontFamily: 'monospace', fontSize: '0.875rem', fontWeight: 800, color: '#0F172A' }}>
                      AED {item.sellingPrice.toFixed(2)}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Chip
                      label={`${item.marginPercent}%`}
                      size="small"
                      sx={{
                        fontFamily: 'monospace',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        bgcolor: item.marginPercent >= 75 ? '#F0FDF4' : '#FFF7ED',
                        color: item.marginPercent >= 75 ? '#16A34A' : '#EA580C',
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography sx={{ fontFamily: 'monospace', fontSize: '0.8125rem', fontWeight: 600 }}>
                      {item.dailySalesVolume.toLocaleString()} units
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Switch
                      checked={item.isAvailable}
                      onChange={() => toggleMenuItemAvailability(item.id)}
                      color="error"
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};
