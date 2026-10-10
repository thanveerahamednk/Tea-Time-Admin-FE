import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
} from '@mui/material';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

export type AlertModalSeverity = 'success' | 'warning' | 'error' | 'info';

export interface AlertModalProps {
  open: boolean;
  title: string;
  message: React.ReactNode;
  severity?: AlertModalSeverity;
  actionLabel?: string;
  onClose: () => void;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  open,
  title,
  message,
  severity = 'info',
  actionLabel = 'Dismiss',
  onClose,
}) => {
  const getSeverityConfig = () => {
    switch (severity) {
      case 'success':
        return {
          icon: <CheckCircleOutlineRoundedIcon sx={{ fontSize: 36, color: '#16A34A' }} />,
          iconBg: 'rgba(22, 163, 74, 0.1)',
          btnColor: '#16A34A',
          btnHover: '#15803D',
        };
      case 'warning':
        return {
          icon: <WarningAmberRoundedIcon sx={{ fontSize: 36, color: '#EA580C' }} />,
          iconBg: 'rgba(234, 88, 12, 0.1)',
          btnColor: '#EA580C',
          btnHover: '#C2410C',
        };
      case 'error':
        return {
          icon: <ErrorOutlineRoundedIcon sx={{ fontSize: 36, color: '#DC2626' }} />,
          iconBg: 'rgba(220, 38, 38, 0.1)',
          btnColor: '#DC2626',
          btnHover: '#B91C1C',
        };
      case 'info':
      default:
        return {
          icon: <InfoOutlinedIcon sx={{ fontSize: 36, color: '#2563EB' }} />,
          iconBg: 'rgba(37, 99, 235, 0.1)',
          btnColor: '#2563EB',
          btnHover: '#1D4ED8',
        };
    }
  };

  const config = getSeverityConfig();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            p: 1.5,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            textAlign: 'center',
          },
        },
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'center', pt: 2, pb: 1 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: config.iconBg,
          }}
        >
          {config.icon}
        </Box>
      </Box>

      <DialogTitle sx={{ pt: 1, pb: 0.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F172A', fontSize: '1.2rem' }}>
          {title}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ py: 1, px: 3 }}>
        <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6 }}>
          {message}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'center', pb: 2, pt: 1.5 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            bgcolor: config.btnColor,
            '&:hover': { bgcolor: config.btnHover },
            color: '#FFFFFF',
            fontWeight: 700,
            borderRadius: 1.5,
            px: 3.5,
            py: 0.8,
            textTransform: 'none',
          }}
        >
          {actionLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
