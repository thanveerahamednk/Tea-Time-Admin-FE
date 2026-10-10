import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  InputAdornment,
  IconButton,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import StorefrontIcon from '@mui/icons-material/Storefront';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ChairIcon from '@mui/icons-material/Chair';
import { Outlet, OutletFormat, OutletStatus } from '../../../types';
import { useErpStore } from '../../../stores/useErpStore';
import { ConfirmationModal } from '@components/status-widgets/ConfirmationModal';
import { AlertModal } from '@components/status-widgets/AlertModal';

interface CreateOutletModalProps {
  open: boolean;
  onClose: () => void;
}

const REGIONS = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Al Ain',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
  'Riyadh, KSA',
  'Doha, Qatar',
  'Muscat, Oman',
];

const FORMATS: OutletFormat[] = [
  'Drive-Thru',
  'High-Street Cafe',
  'Mall Outlet',
  'Express Kiosk',
];

const STATUSES: { value: OutletStatus; label: string }[] = [
  { value: 'OPERATIONAL', label: 'Operational (Normal)' },
  { value: 'PEAK_HOURS', label: 'Peak Hours Active' },
  { value: 'MAINTENANCE', label: 'Maintenance / Setup' },
  { value: 'OFFLINE', label: 'Offline / Pending Launch' },
];

export const CreateOutletModal: React.FC<CreateOutletModalProps> = ({ open, onClose }) => {
  const { addOutlet, outlets } = useErpStore();

  const nextCodeNum = outlets.length + 1;
  const defaultCode = `TT-DXB-${String(nextCodeNum).padStart(2, '0')}`;

  const [formData, setFormData] = useState({
    code: defaultCode,
    name: '',
    region: 'Dubai',
    city: 'Dubai',
    format: 'High-Street Cafe' as OutletFormat,
    status: 'OPERATIONAL' as OutletStatus,
    managerName: '',
    phone: '+971 4 330 0000',
    openingHours: '06:00 AM - 02:00 AM',
    dailyTarget: 14000,
    seatingCapacity: 24,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.code.trim()) errs.code = 'Branch code is required';
    if (!formData.name.trim()) errs.name = 'Outlet name is required';
    if (!formData.managerName.trim()) errs.managerName = 'Branch manager name is required';
    if (!formData.phone.trim()) errs.phone = 'Contact phone is required';
    if (formData.dailyTarget <= 0) errs.dailyTarget = 'Target must be greater than 0';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setShowConfirmModal(true);
  };

  const handleConfirmCreate = () => {
    const newOutlet: Outlet = {
      id: `out-${Date.now()}`,
      code: formData.code.trim().toUpperCase(),
      name: formData.name.trim(),
      region: formData.region,
      city: formData.city,
      format: formData.format,
      status: formData.status,
      managerName: formData.managerName.trim(),
      phone: formData.phone.trim(),
      openingHours: formData.openingHours.trim(),
      dailyRevenue: 0,
      dailyTarget: Number(formData.dailyTarget),
      ordersCountToday: 0,
      activeOrders: 0,
      averageBrewTimeMinutes: 2.5,
      stockHealthPercentage: 100,
      seatingCapacity: Number(formData.seatingCapacity),
    };

    addOutlet(newOutlet);
    setShowConfirmModal(false);
    setShowSuccessAlert(true);
  };

  const handleSuccessClose = () => {
    setShowSuccessAlert(false);
    onClose();
    // Reset form
    setFormData({
      code: `TT-DXB-${String(outlets.length + 2).padStart(2, '0')}`,
      name: '',
      region: 'Dubai',
      city: 'Dubai',
      format: 'High-Street Cafe',
      status: 'OPERATIONAL',
      managerName: '',
      phone: '+971 4 330 0000',
      openingHours: '06:00 AM - 02:00 AM',
      dailyTarget: 14000,
      seatingCapacity: 24,
    });
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3,
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              overflow: 'hidden',
            },
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
            py: 2,
            bgcolor: '#0F172A',
            color: '#FFFFFF',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                bgcolor: 'rgba(220, 38, 38, 0.2)',
                border: '1px solid #DC2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#DC2626',
              }}
            >
              <StorefrontIcon fontSize="small" />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.2 }}>
                Register New Tea Time Outlet
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                Expand the Tea Time 40+ GCC branch network and configure POS terminals
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} size="small" sx={{ color: '#94A3B8', '&:hover': { color: '#FFFFFF' } }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Box component="form" onSubmit={handleSubmitClick}>
          <DialogContent sx={{ p: 3 }}>
            <Grid container spacing={2.5}>
              {/* Branch Code & Name */}
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Branch Code"
                  placeholder="e.g. TT-DXB-43"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  error={Boolean(errors.code)}
                  helperText={errors.code}
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Outlet Name"
                  placeholder="e.g. Downtown Dubai Boulevard"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                  required
                />
              </Grid>

              {/* Region & City */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Region / Emirate</InputLabel>
                  <Select
                    label="Region / Emirate"
                    value={formData.region}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        region: e.target.value,
                        city: e.target.value.split(',')[0],
                      })
                    }
                  >
                    {REGIONS.map((r) => (
                      <MenuItem key={r} value={r}>
                        {r}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="City / Municipality"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  required
                />
              </Grid>

              {/* Format & Status */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Outlet Format</InputLabel>
                  <Select
                    label="Outlet Format"
                    value={formData.format}
                    onChange={(e) => setFormData({ ...formData, format: e.target.value as OutletFormat })}
                  >
                    {FORMATS.map((f) => (
                      <MenuItem key={f} value={f}>
                        {f}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Initial Status</InputLabel>
                  <Select
                    label="Initial Status"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as OutletStatus })}
                  >
                    {STATUSES.map((s) => (
                      <MenuItem key={s.value} value={s.value}>
                        {s.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Manager & Contact */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Branch Manager Name"
                  placeholder="e.g. Tariq Mansoor"
                  value={formData.managerName}
                  onChange={(e) => setFormData({ ...formData, managerName: e.target.value })}
                  error={Boolean(errors.managerName)}
                  helperText={errors.managerName}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon fontSize="small" sx={{ color: '#94A3B8' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Branch Contact Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  error={Boolean(errors.phone)}
                  helperText={errors.phone}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneIcon fontSize="small" sx={{ color: '#94A3B8' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                  required
                />
              </Grid>

              {/* Operating Hours, Target, Seats */}
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Operating Hours"
                  value={formData.openingHours}
                  onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <AccessTimeIcon fontSize="small" sx={{ color: '#94A3B8' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Daily Revenue Target (AED)"
                  type="number"
                  value={formData.dailyTarget}
                  onChange={(e) => setFormData({ ...formData, dailyTarget: Number(e.target.value) })}
                  error={Boolean(errors.dailyTarget)}
                  helperText={errors.dailyTarget}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <AttachMoneyIcon fontSize="small" sx={{ color: '#94A3B8' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Seating Capacity"
                  type="number"
                  value={formData.seatingCapacity}
                  onChange={(e) => setFormData({ ...formData, seatingCapacity: Number(e.target.value) })}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <ChairIcon fontSize="small" sx={{ color: '#94A3B8' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ px: 3, py: 2, bgcolor: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
            <Button
              onClick={onClose}
              variant="outlined"
              sx={{ borderColor: '#CBD5E1', color: '#475569', textTransform: 'none', fontWeight: 600 }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{ bgcolor: '#DC2626', '&:hover': { bgcolor: '#B91C1C' }, textTransform: 'none', fontWeight: 700 }}
            >
              Register & Provision Outlet
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Common Reusable Confirmation Modal */}
      <ConfirmationModal
        open={showConfirmModal}
        title="Confirm Outlet Registration"
        message={`Are you sure you want to register ${formData.name} (${formData.code}) in ${formData.city}? It will immediately be synchronized across central ERP inventory, POS kitchen streams, and revenue dashboards.`}
        confirmLabel="Provision Branch"
        severity="info"
        onConfirm={handleConfirmCreate}
        onCancel={() => setShowConfirmModal(false)}
      />

      {/* Common Reusable Alert Modal */}
      <AlertModal
        open={showSuccessAlert}
        title="Branch Provisioned Successfully!"
        message={`Outlet ${formData.name} (${formData.code}) has been registered into the Tea Time network. Central commissary replenishment channels and POS terminal sync are now active.`}
        severity="success"
        actionLabel="Go to Outlets List"
        onClose={handleSuccessClose}
      />
    </>
  );
};
