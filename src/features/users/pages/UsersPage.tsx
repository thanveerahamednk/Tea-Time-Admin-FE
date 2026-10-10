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
  TextField,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import SecurityIcon from '@mui/icons-material/Security';
import { useErpStore } from '../../../stores/useErpStore';

export const UsersPage: React.FC = () => {
  const { users, toggleUserStatus } = useErpStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter((u) => {
    return (
      !searchTerm ||
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              System Users & Access Control (RBAC)
            </Typography>
            <Chip
              label={`${users.length} Authorized Accounts`}
              size="small"
              sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Enterprise ERP accounts, role privileges, and authentication security for 40+ stores.
          </Typography>
        </Box>
      </Box>

      {/* Filter toolbar */}
      <Card sx={{ mb: 3, bgcolor: '#FFFFFF' }}>
        <CardContent sx={{ p: 2 }}>
          <TextField
            size="small"
            placeholder="Search users by name, corporate email, or role..."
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

      {/* Users Table */}
      <Card sx={{ bgcolor: '#FFFFFF' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>User Name</TableCell>
                <TableCell>Corporate Email</TableCell>
                <TableCell>Security Role</TableCell>
                <TableCell>Assigned Scope</TableCell>
                <TableCell>2FA Security</TableCell>
                <TableCell>Last Activity</TableCell>
                <TableCell>Account Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map((u) => {
                const isActive = u.status === 'ACTIVE';
                return (
                  <TableRow key={u.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            bgcolor: u.role === 'SUPER_ADMIN' ? '#DC2626' : '#0F172A',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '0.8125rem',
                          }}
                        >
                          {u.name.charAt(0)}
                        </Box>
                        <Typography sx={{ fontWeight: 700, fontSize: '0.84375rem', color: '#0F172A' }}>
                          {u.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.8125rem', color: '#64748B' }}>
                      {u.email}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={u.role.replace('_', ' ')}
                        size="small"
                        sx={{
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          bgcolor: u.role === 'SUPER_ADMIN' ? '#FEF2F2' : '#F1F5F9',
                          color: u.role === 'SUPER_ADMIN' ? '#DC2626' : '#334155',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.8125rem', color: '#475569' }}>
                      {u.assignedScope}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={u.twoFactorEnabled ? '2FA Active' : 'Disabled'}
                        size="small"
                        sx={{
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          bgcolor: u.twoFactorEnabled ? '#F0FDF4' : '#FFF7ED',
                          color: u.twoFactorEnabled ? '#16A34A' : '#EA580C',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.78125rem', color: '#64748B' }}>
                      {u.lastLogin}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={u.status}
                        size="small"
                        sx={{
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          bgcolor: isActive ? '#F0FDF4' : '#FEF2F2',
                          color: isActive ? '#16A34A' : '#DC2626',
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="text"
                        onClick={() => toggleUserStatus(u.id)}
                        sx={{
                          color: isActive ? '#DC2626' : '#16A34A',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                        }}
                      >
                        {isActive ? 'Suspend' : 'Activate'}
                      </Button>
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
