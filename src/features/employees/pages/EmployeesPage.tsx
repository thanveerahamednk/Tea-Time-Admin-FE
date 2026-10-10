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
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import BadgeIcon from '@mui/icons-material/Badge';
import PhoneIcon from '@mui/icons-material/Phone';
import { useErpStore } from '../../../stores/useErpStore';

export const EmployeesPage: React.FC = () => {
  const { employees, outlets, selectedOutletId } = useErpStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const filteredEmployees = employees.filter((emp) => {
    const matchOutlet = selectedOutletId === 'ALL' || emp.outletId === selectedOutletId;
    const matchRole = roleFilter === 'ALL' || emp.role === roleFilter;
    const matchSearch =
      !searchTerm ||
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.empCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.outletName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchOutlet && matchRole && matchSearch;
  });

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Employees & Workforce Directory
            </Typography>
            <Chip
              label={`${employees.length} Staff On Record`}
              size="small"
              sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Branch tea masters, shift supervisors, store managers, and barista staff across 40+ outlets.
          </Typography>
        </Box>
      </Box>

      {/* Filter toolbar */}
      <Card sx={{ mb: 3, bgcolor: '#FFFFFF' }}>
        <CardContent sx={{ p: 2, display: 'flex', gap: 2 }}>
          <TextField
            size="small"
            placeholder="Search employee by name, code, or outlet..."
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
            <InputLabel>Role Filter</InputLabel>
            <Select
              value={roleFilter}
              label="Role Filter"
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <MenuItem value="ALL">All Roles</MenuItem>
              <MenuItem value="Head Tea Master">Head Tea Master</MenuItem>
              <MenuItem value="Store Manager">Store Manager</MenuItem>
              <MenuItem value="Shift Supervisor">Shift Supervisor</MenuItem>
              <MenuItem value="Barista & Cashier">Barista & Cashier</MenuItem>
              <MenuItem value="Commissary Specialist">Commissary Specialist</MenuItem>
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      {/* Employees Table */}
      <Card sx={{ bgcolor: '#FFFFFF' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Emp Code</TableCell>
                <TableCell>Full Name</TableCell>
                <TableCell>Designation / Role</TableCell>
                <TableCell>Assigned Outlet</TableCell>
                <TableCell>Shift Schedule</TableCell>
                <TableCell>Mobile Phone</TableCell>
                <TableCell align="right">Monthly Salary</TableCell>
                <TableCell align="center">Duty Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEmployees.map((emp) => {
                const isOnDuty = emp.status === 'ON_DUTY';
                return (
                  <TableRow key={emp.id} hover>
                    <TableCell sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.78125rem', color: '#0F172A' }}>
                      {emp.empCode}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontWeight: 700, fontSize: '0.84375rem', color: '#0F172A' }}>
                        {emp.name}
                      </Typography>
                      <Typography sx={{ fontSize: '0.71875rem', color: '#64748B' }}>
                        Joined: {emp.joinDate}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={emp.role}
                        size="small"
                        sx={{
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          bgcolor: emp.role === 'Head Tea Master' ? '#FEF2F2' : emp.role === 'Store Manager' ? '#F0F9FF' : '#F8FAFC',
                          color: emp.role === 'Head Tea Master' ? '#DC2626' : emp.role === 'Store Manager' ? '#0284C7' : '#334155',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.8125rem', fontWeight: 600, color: '#0F172A' }}>
                      {emp.outletName}
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.78125rem', color: '#475569' }}>
                      {emp.shift}
                    </TableCell>
                    <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.78125rem', color: '#64748B' }}>
                      {emp.phone}
                    </TableCell>
                    <TableCell align="right" sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.84375rem' }}>
                      AED {emp.salaryMonthly.toLocaleString()}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={emp.status.replace('_', ' ')}
                        size="small"
                        sx={{
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          bgcolor: isOnDuty ? '#F0FDF4' : '#FFF7ED',
                          color: isOnDuty ? '#16A34A' : '#EA580C',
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
