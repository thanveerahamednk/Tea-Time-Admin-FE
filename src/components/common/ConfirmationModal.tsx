import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  CircularProgress,
} from '@mui/material';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

export type ConfirmationSeverity = 'danger' | 'warning' | 'info' | 'success';

export interface ConfirmationModalProps {
  open: boolean;
  title: string;
  message: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  severity?: ConfirmationSeverity;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  title,
  message,
  confirmLabel = 'Confirm Action',
  cancelLabel = 'Cancel',
  severity = 'warning',
  loading = false,
  onConfirm,
  onCancel,
}) => {
  const getSeverityConfig = () => {
    switch (severity) {
      case 'danger':
        return {
          icon: <ErrorOutlineRoundedIcon sx={{ fontSize: 32, color: '#DC2626' }} />,
          iconBg: 'rgba(220, 38, 38, 0.1)',
          confirmBtnColor: '#DC2626',
          confirmBtnHover: '#B91C1C',
        };
      case 'warning':
        return {
          icon: <WarningAmberRoundedIcon sx={{ fontSize: 32, color: '#EA580C' }} />,
          iconBg: 'rgba(234, 88, 12, 0.1)',
          confirmBtnColor: '#EA580C',
          confirmBtnHover: '#C2410C',
        };
      case 'success':
        return {
          icon: <CheckCircleOutlineRoundedIcon sx={{ fontSize: 32, color: '#16A34A' }} />,
          iconBg: 'rgba(22, 163, 74, 0.1)',
          confirmBtnColor: '#16A34A',
          confirmBtnHover: '#15803D',
        };
      case 'info':
      default:
        return {
          icon: <InfoOutlinedIcon sx={{ fontSize: 32, color: '#2563EB' }} />,
          iconBg: 'rgba(37, 99, 235, 0.1)',
          confirmBtnColor: '#2563EB',
          confirmBtnHover: '#1D4ED8',
        };
    }
  };

  const config = getSeverityConfig();

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onCancel}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            p: 1,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          },
        },
      }}
    >
      <DialogTitle sx={{ pb: 1, pt: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: config.iconBg,
              flexShrink: 0,
            }}
          >
            {config.icon}
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', fontSize: '1.125rem' }}>
            {title}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ py: 1.5, pl: { xs: 3, sm: 8.5 } }}>
        <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6 }}>
          {message}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1.5, gap: 1 }}>
        <Button
          onClick={onCancel}
          disabled={loading}
          variant="outlined"
          sx={{
            borderColor: '#CBD5E1',
            color: '#475569',
            fontWeight: 600,
            borderRadius: 1.5,
            px: 2,
            textTransform: 'none',
          }}
        >
          {cancelLabel}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={loading}
          variant="contained"
          sx={{
            bgcolor: config.confirmBtnColor,
            '&:hover': { bgcolor: config.confirmBtnHover },
            color: '#FFFFFF',
            fontWeight: 700,
            borderRadius: 1.5,
            px: 2.5,
            textTransform: 'none',
            minWidth: 100,
          }}
        >
          {loading ? <CircularProgress size={20} color="inherit" /> : confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
